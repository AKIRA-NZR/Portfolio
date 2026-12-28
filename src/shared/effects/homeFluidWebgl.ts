export const HOME_FLUID_FS = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform float u_time;
  uniform vec2 u_res;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.92;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    uv.x *= u_res.x / u_res.y;
    float t = u_time * 0.14;

    vec2 q = vec2(
      fbm(uv * 1.45 + vec2(t, t * 0.6)),
      fbm(uv * 1.45 + vec2(-t * 0.7, t * 0.4) + vec2(5.2, 1.3))
    );
    vec2 r = vec2(
      fbm(uv * 1.65 + 2.4 * q + vec2(1.7, 9.2) + t * 0.5),
      fbm(uv * 1.65 + 2.4 * q + vec2(8.3, 2.8) - t * 0.4)
    );
    float f = fbm(uv * 1.35 + 2.2 * r);

    float ridge = pow(smoothstep(0.32, 0.84, f), 2.2);
    float sheen = pow(smoothstep(0.58, 0.92, length(r - q)), 2.6) * 0.35;
    float lum = 0.035 + ridge * 0.34 + sheen;
    gl_FragColor = vec4(vec3(lum), 1.0);
  }
`;

/** Home P1 domain-warped FBM WebGL backdrop (desktop 30fps, max 640px) with CSS fallback. */
export function initHomeFluidWebgl(): void {
  const canvas = document.getElementById('homeFluidCanvas') as HTMLCanvasElement | null;
  if (!canvas || !canvas.isConnected || canvas.dataset.fluidInit === 'true') return;
  canvas.dataset.fluidInit = 'true';

  const container = canvas.parentElement;
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMq = window.matchMedia('(min-width: 768px) and (any-pointer: fine)');
  const FRAME_INTERVAL_MS = 1000 / 30;

  let gl: WebGLRenderingContext | null = null;
  let uTime: WebGLUniformLocation | null = null;
  let uRes: WebGLUniformLocation | null = null;
  let glFailed = false;
  let glRetried = false;
  let rafId = 0;
  let startTimer = 0;
  let lastFrameTime = 0;
  let baseShaderTime = 0;
  let loopStartNow = 0;
  let hasPainted = false;
  let stopped = false;

  const getShaderTime = () => (Date.now() % 86400000) * 0.001;
  const clearStartTimer = () => {
    if (startTimer) {
      window.clearTimeout(startTimer);
      startTimer = 0;
    }
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    clearStartTimer();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    gl = null;
  };

  const setCssFallback = () => {
    clearStartTimer();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    container?.classList.remove('is-webgl-active');
    container?.classList.add('is-css-fallback');
  };

  const ensureWebgl = (): boolean => {
    if (stopped || !canvas.isConnected) return false;
    if (glFailed) return false;
    if (gl) return true;

    const ctx = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });

    if (!ctx) {
      if (!glRetried) {
        glRetried = true;
        requestAnimationFrame(() => {
          if (!stopped && canvas.isConnected) syncMode();
        });
        return false;
      }
      glFailed = true;
      return false;
    }

    const vsSrc = `
      attribute vec2 aPos;
      void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
    `;

    const compile = (type: number, src: string): WebGLShader | null => {
      const sh = ctx.createShader(type);
      if (!sh) return null;
      ctx.shaderSource(sh, src);
      ctx.compileShader(sh);
      if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
        ctx.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(ctx.VERTEX_SHADER, vsSrc);
    const fs = compile(ctx.FRAGMENT_SHADER, HOME_FLUID_FS);
    const prog = ctx.createProgram();
    if (!vs || !fs || !prog) {
      glFailed = true;
      return false;
    }

    ctx.attachShader(prog, vs);
    ctx.attachShader(prog, fs);
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
      glFailed = true;
      return false;
    }

    ctx.useProgram(prog);
    const buf = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, 'aPos');
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

    gl = ctx;
    uTime = ctx.getUniformLocation(prog, 'u_time');
    uRes = ctx.getUniformLocation(prog, 'u_res');
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    return true;
  };

  const resize = () => {
    if (!gl || stopped) return;
    const maxDim = 640;
    const scale = Math.min(0.5, maxDim / Math.max(window.innerWidth, window.innerHeight, 1));
    const w = Math.max(1, Math.floor(window.innerWidth * scale));
    const h = Math.max(1, Math.floor(window.innerHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  const onAfterSwap = () => {
    if (!canvas.isConnected) {
      cleanup();
    }
  };

  const cleanup = () => {
    if (stopped) return;
    stopped = true;
    clearStartTimer();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pagehide', cleanup);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('astro:after-swap', onAfterSwap);
    desktopMq.removeEventListener?.('change', syncMode);
    reducedMotionMq.removeEventListener?.('change', syncMode);
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl = null;
    }
  };

  const render = (now: number) => {
    if (stopped || !canvas.isConnected) {
      cleanup();
      return;
    }
    if (document.hidden || !desktopMq.matches || reducedMotionMq.matches || !gl) {
      rafId = 0;
      return;
    }
    if (now - lastFrameTime >= FRAME_INTERVAL_MS) {
      lastFrameTime = now;
      gl.uniform1f(uTime, baseShaderTime + (now - loopStartNow) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    rafId = requestAnimationFrame(render);
  };

  const startLoop = () => {
    clearStartTimer();
    if (stopped || !canvas.isConnected || document.hidden || !desktopMq.matches || reducedMotionMq.matches || !gl || rafId) {
      return;
    }
    loopStartNow = performance.now();
    lastFrameTime = loopStartNow;
    rafId = requestAnimationFrame(render);
  };

  const syncMode = () => {
    if (stopped || !canvas.isConnected) {
      cleanup();
      return;
    }
    if (reducedMotionMq.matches || !desktopMq.matches) {
      setCssFallback();
      return;
    }
    if (!ensureWebgl()) {
      setCssFallback();
      return;
    }
    resize();
    baseShaderTime = getShaderTime();
    loopStartNow = performance.now();
    lastFrameTime = loopStartNow;
    gl!.uniform1f(uTime, baseShaderTime);
    gl!.uniform2f(uRes, canvas.width, canvas.height);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    container?.classList.remove('is-css-fallback');
    container?.classList.add('is-webgl-active');
    if (!document.hidden && !rafId) {
      if (!hasPainted) {
        hasPainted = true;
        clearStartTimer();
        startTimer = window.setTimeout(startLoop, 120);
      } else {
        startLoop();
      }
    }
  };

  const onResize = () => {
    if (stopped || !canvas.isConnected) {
      cleanup();
      return;
    }
    syncMode();
  };

  const onVisibility = () => {
    if (stopped || !canvas.isConnected) {
      cleanup();
      return;
    }
    if (!document.hidden) syncMode();
    else {
      clearStartTimer();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('pagehide', cleanup);
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('astro:after-swap', onAfterSwap);
  desktopMq.addEventListener?.('change', syncMode);
  reducedMotionMq.addEventListener?.('change', syncMode);

  syncMode();
}

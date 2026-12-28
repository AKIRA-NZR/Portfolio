export const ABOUT_AURORA_FS = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform float u_time;
  uniform vec2 u_res;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / u_res.y;
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
    float t = u_time * 0.22;
    float curtain = 0.0;
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float wave = sin(p.x * (2.6 + fi * 0.9) + t * (0.7 + fi * 0.2) + sin(p.y * 2.2 - t * 0.4 + fi) * 0.8);
      float band = exp(-abs(wave) * 2.45);
      curtain += band * (0.28 - fi * 0.04);
    }
    float verticalFade = smoothstep(0.0, 0.85, uv.y) * smoothstep(1.05, 0.25, uv.y);
    float lum = curtain * (0.45 + 0.55 * verticalFade);
    vec3 base = vec3(0.055, 0.055, 0.063);
    vec3 graphite = vec3(0.38, 0.38, 0.43);
    vec3 silver = vec3(0.86, 0.86, 0.91);
    vec3 col = base + mix(graphite, silver, smoothstep(0.14, 0.68, lum)) * lum * 0.95;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Sobre W1 vertical silk aurora WebGL backdrop (U5 monochrome, 30fps, max 640px) with CSS fallback. */
export function initAboutAuroraWebgl(): void {
  const canvas = document.getElementById('aboutAuroraCanvas') as HTMLCanvasElement | null;
  if (!canvas || !canvas.isConnected || canvas.dataset.auroraInit === 'true') return;
  canvas.dataset.auroraInit = 'true';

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
    const fs = compile(ctx.FRAGMENT_SHADER, ABOUT_AURORA_FS);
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

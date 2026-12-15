(() => {
  const portrait = document.querySelector('.portrait-optics');
  const image = portrait?.querySelector('img');
  if (!image) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const optics = {
    faceCenter: [0.37, 0.46],
    blurRadius: 6,
    clearRadius: 0.19,
    transitionWidth: 0.24,
    dispersion: 3.2,
    fadeIn: 9,
    fadeOut: 6
  };

  const vertex = `
    attribute vec2 position;
    varying vec2 uv;
    void main() {
      uv = position * vec2(0.5, -0.5) + 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;
  const fragment = `
    precision mediump float;
    varying vec2 uv;
    uniform sampler2D photo;
    uniform vec2 size, center, drift;
    uniform float amount, blurRadius, clearRadius, transitionWidth, dispersion;
    void main() {
      vec2 delta = (uv - center) * size / min(size.x, size.y);
      float shape = length(vec2(delta.x + delta.y * 0.16, delta.y * 0.91));
      shape += 0.015 * sin(delta.x * 18.0 + delta.y * 11.0);
      float outside = smoothstep(clearRadius, clearRadius + transitionWidth, shape);
      float fringe = 4.0 * outside * (1.0 - outside);
      vec2 b = vec2(blurRadius * outside * amount) / size;
      vec3 color = texture2D(photo, uv).rgb * 0.20;
      color += texture2D(photo, uv + vec2(b.x, 0.0)).rgb * 0.12;
      color += texture2D(photo, uv - vec2(b.x, 0.0)).rgb * 0.12;
      color += texture2D(photo, uv + vec2(0.0, b.y)).rgb * 0.12;
      color += texture2D(photo, uv - vec2(0.0, b.y)).rgb * 0.12;
      color += texture2D(photo, uv + b * 0.72).rgb * 0.08;
      color += texture2D(photo, uv - b * 0.72).rgb * 0.08;
      color += texture2D(photo, uv + b * vec2(0.72, -0.72)).rgb * 0.08;
      color += texture2D(photo, uv - b * vec2(0.72, -0.72)).rgb * 0.08;

      vec2 shift = drift * dispersion * fringe * amount / size;
      vec3 original = texture2D(photo, uv).rgb;
      vec2 separation = vec2(texture2D(photo, uv + shift).r - original.r,
                             texture2D(photo, uv - shift).b - original.b);
      gl_FragColor = vec4(color + vec3(separation.x, 0.0, separation.y) * 0.50, 1.0);
    }
  `;

  function createRenderer() {
    const canvas = document.createElement('canvas');
    const options = { alpha: false, antialias: false, depth: false };
    const modern = canvas.getContext('webgl2', options);
    const gl = modern || canvas.getContext('webgl', options);
    if (!gl) return null;

    const program = gl.createProgram();
    const vertexSource = modern
      ? '#version 300 es\n' + vertex.replace('attribute ', 'in ').replace('varying ', 'out ')
      : vertex;
    const fragmentSource = modern
      ? '#version 300 es\n' + fragment
        .replace('varying vec2 uv;', 'in vec2 uv;\n    out vec4 outputColor;')
        .replaceAll('texture2D(', 'texture(')
        .replace('gl_FragColor', 'outputColor')
      : fragment;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);

    const geometry = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, geometry);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    } catch {
      return null;
    }

    const uniforms = Object.fromEntries(
      ['size', 'center', 'drift', 'amount', 'blurRadius', 'clearRadius', 'transitionWidth', 'dispersion']
        .map(name => [name, gl.getUniformLocation(program, name)])
    );
    for (const key of ['blurRadius', 'clearRadius', 'transitionWidth', 'dispersion']) {
      gl.uniform1f(uniforms[key], optics[key]);
    }
    canvas.hidden = true;
    canvas.setAttribute('aria-hidden', 'true');
    portrait.append(canvas);
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      reset();
      renderer = null;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      canvas.remove();
      attempted = false;
    }, { once: true });
    return { canvas, gl, uniforms };
  }

  let renderer;
  let attempted = false;
  let frame = 0;
  let lastFrame = 0;
  let lastPointer;
  let inside = false;
  let amount = 1;
  let bounds;
  const center = [...optics.faceCenter];
  const target = [...optics.faceCenter];
  const velocity = [0, 0];
  const drift = [0, 0];

  function measure() {
    const box = image.getBoundingClientRect();
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    bounds = {
      width, height,
      left: box.left + (box.width - width) / 2,
      top: box.top + (box.height - height) / 2
    };
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    lastPointer = undefined;
    inside = false;
    amount = 0;
    velocity.fill(0);
    drift.fill(0);
    if (renderer) renderer.canvas.hidden = true;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(time) {
    frame = 0;
    if (!renderer || document.hidden || !image.getClientRects().length) {
      reset();
      return;
    }
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 1 / 60;
    lastFrame = time;
    const ease = speed => 1 - Math.exp(-speed * dt);
    const goal = 1;
    amount += (goal - amount) * ease(inside ? optics.fadeIn : optics.fadeOut);

    for (let axis = 0; axis < 2; axis++) {
      center[axis] += (target[axis] - center[axis]) * ease(22);
      drift[axis] += (velocity[axis] - drift[axis]) * ease(16);
      velocity[axis] *= Math.exp(-8 * dt);
    }
    const { canvas, gl, uniforms } = renderer;
    const { width, height } = bounds;
    const density = Math.min(devicePixelRatio || 1, 2);
    const pixelsWide = Math.max(1, Math.round(width * density));
    const pixelsHigh = Math.max(1, Math.round(height * density));
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh || !canvas.style.width) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      gl.viewport(0, 0, pixelsWide, pixelsHigh);
    }
    gl.uniform2f(uniforms.size, width, height);
    gl.uniform2fv(uniforms.center, center);
    gl.uniform2fv(uniforms.drift, drift);
    gl.uniform1f(uniforms.amount, amount);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.hidden = false;

    if (Math.abs(goal - amount) > 0.004 ||
        Math.hypot(target[0] - center[0], target[1] - center[1]) > 0.001 ||
        Math.hypot(...drift) + Math.hypot(...velocity) > 0.008) {
      schedule();
    } else {
      lastFrame = 0;
    }
  }

  function follow(event) {
    if (event.pointerType !== 'mouse' || motion.matches || !image.naturalWidth) return;
    measure();
    const { left, top, width, height } = bounds;
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    if (x < 0 || x > 1 || y < 0 || y > 1) {
      leave();
      return;
    }
    if (!attempted) {
      attempted = true;
      renderer = createRenderer();
    }
    if (!renderer) return;
    inside = true;
    target[0] = x;
    target[1] = y;
    if (lastPointer) {
      const dt = Math.max(event.timeStamp - lastPointer.time, 8);
      const dx = (event.clientX - lastPointer.x) / dt;
      const dy = (event.clientY - lastPointer.y) / dt;
      const limit = Math.max(1.2, Math.hypot(dx, dy));
      velocity[0] = dx / limit;
      velocity[1] = dy / limit;
    }
    lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    schedule();
  }

  function leave() {
    if (!inside) return;
    inside = false;
    lastPointer = undefined;
    target.splice(0, 2, ...optics.faceCenter);
    velocity.fill(0);
    schedule();
  }

  portrait.addEventListener('pointerenter', follow);
  portrait.addEventListener('pointermove', follow);
  portrait.addEventListener('pointerleave', leave);
  portrait.addEventListener('pointercancel', leave);
  function refresh() {
    reset();
    if (document.hidden || !image.naturalWidth || !image.getClientRects().length ||
        !matchMedia('(any-hover: hover) and (any-pointer: fine)').matches) return;
    measure();
    if (!attempted) {
      attempted = true;
      renderer = createRenderer();
    }
    if (!renderer) return;
    center.splice(0, 2, ...optics.faceCenter);
    target.splice(0, 2, ...optics.faceCenter);
    amount = 1;
    schedule();
  }
  image.addEventListener('load', refresh);
  new ResizeObserver(refresh).observe(image);
  window.addEventListener('resize', refresh);
  window.addEventListener('hashchange', refresh);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  refresh();
})();

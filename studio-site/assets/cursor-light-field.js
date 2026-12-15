(() => {
  const panel = document.querySelector('.appearance-panel');
  if (!panel) return;
  const settings = {
    noiseExponent: 6, noiseScale: 1.5,
    lightIntensity: 5, lightDistance: 145
  };
  const preference = 'mingjie-light-field';
  const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const label = document.createElement('label');
  label.className = 'light-field-option';
  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.defaultChecked = true;
  try { toggle.checked = localStorage.getItem(preference) !== 'off'; } catch {}
  label.append(toggle, ' Cursor light field');
  panel.querySelector('form').before(label);

  const vertex = `
    attribute vec2 point;
    void main() { gl_Position = vec4(point, 0.0, 1.0); }
  `;
  const fragment = "\n    precision highp float;\n    uniform vec2 resolution, cursor;\n    uniform float ratio, initialLight, noiseExponent, noiseScale, lightIntensity, lightDistance;\n    //\n// Description : Array and textureless GLSL 2D simplex noise function.\n//      Author : Ian McEwan, Ashima Arts.\n//  Maintainer : stegu\n//     Lastmod : 20110822 (ijm)\n//     License : Copyright (C) 2011 Ashima Arts. All rights reserved.\n//               Distributed under the MIT License. See LICENSE file.\n//               https://github.com/ashima/webgl-noise\n//               https://github.com/stegu/webgl-noise\n// \n\nvec3 mod289(vec3 x) {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\n\nvec2 mod289(vec2 x) {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\n\nvec3 permute(vec3 x) {\n  return mod289(((x*34.0)+10.0)*x);\n}\n\nfloat snoise(vec2 v)\n  {\n  const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0\n                      0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)\n                     -0.577350269189626,  // -1.0 + 2.0 * C.x\n                      0.024390243902439); // 1.0 / 41.0\n// First corner\n  vec2 i  = floor(v + dot(v, C.yy) );\n  vec2 x0 = v -   i + dot(i, C.xx);\n\n// Other corners\n  vec2 i1;\n  //i1.x = step( x0.y, x0.x ); // x0.x > x0.y ? 1.0 : 0.0\n  //i1.y = 1.0 - i1.x;\n  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\n  // x0 = x0 - 0.0 + 0.0 * C.xx ;\n  // x1 = x0 - i1 + 1.0 * C.xx ;\n  // x2 = x0 - 1.0 + 2.0 * C.xx ;\n  vec4 x12 = x0.xyxy + C.xxzz;\n  x12.xy -= i1;\n\n// Permutations\n  i = mod289(i); // Avoid truncation effects in permutation\n  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))\n\t\t+ i.x + vec3(0.0, i1.x, 1.0 ));\n\n  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\n  m = m*m ;\n  m = m*m ;\n\n// Gradients: 41 points uniformly over a line, mapped onto a diamond.\n// The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)\n\n  vec3 x = 2.0 * fract(p * C.www) - 1.0;\n  vec3 h = abs(x) - 0.5;\n  vec3 ox = floor(x + 0.5);\n  vec3 a0 = x - ox;\n\n// Normalise gradients implicitly by scaling m\n// Approximation of: m *= inversesqrt( a0*a0 + h*h );\n  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );\n\n// Compute final noise value at P\n  vec3 g;\n  g.x  = a0.x  * x0.x  + h.x  * x0.y;\n  g.yz = a0.yz * x12.xz + h.yz * x12.yw;\n  return 130.0 * dot(m, g);\n}\n\n    void main() {\n      float viewportHeight = resolution.y / ratio;\n      float unitsPerPixel = 200.0 * tan(radians(25.0)) / viewportHeight;\n      vec3 surface = vec3((gl_FragCoord.xy - resolution * 0.5) / ratio * unitsPerPixel, 0.0);\n      vec2 ndc = cursor / resolution * 2.0 - 1.0;\n      float span = 40.0 * tan(radians(50.0));\n      vec3 lamp = vec3(ndc.x * span * resolution.x / resolution.y, ndc.y * span, 80.0);\n      lamp = mix(lamp, vec3(0.0, 0.0, 60.0), initialLight);\n      vec3 ray = lamp - surface;\n      float range = length(ray);\n      vec3 lightDirection = ray / range;\n      vec3 viewDirection = normalize(vec3(0.0, 0.0, 100.0) - surface);\n      vec3 halfway = normalize(lightDirection + viewDirection);\n      float fresnel = exp2((-5.55473 * dot(viewDirection, halfway) - 6.98316) * dot(viewDirection, halfway));\n      float specular = mix(1.0 / 15.0, 1.0, fresnel) * 4.0 * pow(max(halfway.z, 0.0), 30.0);\n      float irradiance = max(lightDirection.z, 0.0) * lightIntensity * max(1.0 - range / lightDistance, 0.0);\n      float exposure = irradiance * (1.0 + specular);\n      float noiseValue = snoise(gl_FragCoord.xy / noiseScale) * 0.5 + 0.5;\n      // Match the source shader's GLSL clamp argument order.\n      float transparency = noiseValue * min(max(0.1, 22.0), pow(exposure, noiseExponent));\n      gl_FragColor = vec4(vec3(54.0 / 255.0), clamp(1.0 - transparency, 0.0, 1.0));\n    }\n  ";

  function createField() {
    const canvas = document.createElement('canvas');
    const options = { alpha: true, premultipliedAlpha: false, antialias: false, depth: false };
    const modern = canvas.getContext('webgl2', options);
    const gl = modern || canvas.getContext('webgl', options);
    if (!gl) return null;
    const program = gl.createProgram();
    const vertexSource = modern ? '#version 300 es\n' + vertex.replace('attribute', 'in') : vertex;
    const fragmentSource = modern ? '#version 300 es\n' + fragment
      .replace('precision highp float;', 'precision highp float; out vec4 outputColor;')
      .replace('gl_FragColor', 'outputColor') : fragment;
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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const uniform = name => gl.getUniformLocation(program, name);
    for (const [name, value] of Object.entries(settings)) gl.uniform1f(uniform(name), value);
    canvas.className = 'cursor-light-field';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    document.body.prepend(canvas);
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      stop();
      field = null;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      canvas.remove();
      attempted = false;
    }, { once: true });
    return { canvas, gl, resolution: uniform('resolution'), cursor: uniform('cursor'), ratio: uniform('ratio'), initialLight: uniform('initialLight') };
  }

  let field;
  let attempted = false;
  let frame = 0;
  let previous = 0;
  let center;
  let target;
  let initial = true;
  const available = () => toggle.checked && mouse.matches && !reduced.matches && !document.hidden;

  function stop() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    center = target = undefined;
    if (field) field.canvas.hidden = true;
    document.body.classList.remove('light-field-active');
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(time) {
    frame = 0;
    if (document.hidden) return;
    if (!available() || !field || !target) {
      stop();
      return;
    }
    const { canvas, gl, resolution, cursor, ratio } = field;
    const scale = devicePixelRatio || 1;
    const width = Math.round(innerWidth * scale);
    const height = Math.round(innerHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    previous = time;
    const ease = 1;
    center ||= [...target];
    center[0] += (target[0] - center[0]) * ease;
    center[1] += (target[1] - center[1]) * ease;
    const moving = Math.hypot(target[0] - center[0], target[1] - center[1]) > 0.4;
    if (!moving) center = [...target];
    gl.uniform2f(resolution, width, height);
    gl.uniform2f(cursor, center[0] * scale, height - center[1] * scale);
    gl.uniform1f(ratio, scale);
    gl.uniform1f(field.initialLight, initial ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.hidden = false;
    document.body.classList.add('light-field-active');
    if (moving) schedule();
    else previous = 0;
  }

  function activate() {
    if (!available()) return;
    if (!attempted) {
      attempted = true;
      try { field = createField(); } catch {}
    }
    if (!field) return;
    initial = true;
    target = [innerWidth / 2, innerHeight / 2];
    schedule();
  }

  window.addEventListener('pointermove', event => {
    if (!available() || event.pointerType !== 'mouse') return;
    if (!attempted) {
      attempted = true;
      try { field = createField(); } catch {}
    }
    if (!field) return;
    initial = false;
    target = [event.clientX, event.clientY];
    schedule();
  }, { passive: true });
  window.addEventListener('resize', () => { if (target) schedule(); });
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (document.hidden) return;
    if (available() && field && target) schedule();
    else activate();
  });
  mouse.addEventListener('change', stop);
  reduced.addEventListener('change', stop);
  toggle.addEventListener('change', () => {
    try { localStorage.setItem(preference, toggle.checked ? 'on' : 'off'); } catch {}
    if (!toggle.checked) stop();
    else activate();
  });
  activate();
})();

/* Presentation only. One canonical graph, stable world coordinates, no inferred edges.
   Optional presentation metadata: constellationPosition:{x,y}, visualScale,
   visibilityRange:[startZoom,fullZoom], labelPriority, visualTreatment.
   createdAt/updatedAt/revisions and edge createdAt/removedAt pass through unchanged.
   No synthetic temporal records are created. */
class ConstellationSpace {
  static hash(id) { let h = 2166136261; for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
  static layout(nodes, edges) {
    const adjacent = new Map(nodes.map(node => [node.id, []]));
    edges.forEach(edge => { adjacent.get(edge.source)?.push(edge.target); adjacent.get(edge.target)?.push(edge.source); });
    const manual = new Map(nodes.filter(node => node.constellationPosition).map(node => [node.id, node.constellationPosition]));
    return nodes.map(node => {
      const h = this.hash(node.id), angle = (h % 6283) / 1000;
      let p = node.constellationPosition;
      if (!p) {
        const anchor = (adjacent.get(node.id) || []).filter(id => manual.has(id)).sort()[0];
        if (anchor) {
          const a = manual.get(anchor), radius = 210 + h % 500;
          p = { x: a.x + Math.cos(angle) * radius, y: a.y + Math.sin(angle) * radius };
        } else {
          // ID-based placement, independent of array size/order: additions do not reshuffle old nodes.
          const radius = 1100 + h % 10000;
          p = { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * .75 };
        }
      }
      return { ...node, wx: p.x, wy: p.y, seed: h };
    });
  }
  constructor(host, data, callbacks = {}) {
    this.host = host; this.callbacks = callbacks;
    this.nodes = ConstellationSpace.layout(data.nodes, data.edges);
    this.byId = new Map(this.nodes.map(node => [node.id, node]));
    this.adjacent = new Map(this.nodes.map(node => [node.id, []]));
    data.edges.forEach((edge, i) => {
      const a = this.byId.get(edge.source), b = this.byId.get(edge.target);
      if (!a || !b) return;
      const item = { ...edge, a, b, key: String(i), opacity: 0, target: 0 };
      this.adjacent.get(a.id).push(item); this.adjacent.get(b.id).push(item);
    });
    this.grid = new Map();
    this.nodes.forEach(node => { const key = Math.floor(node.wx / 512) + ',' + Math.floor(node.wy / 512); if (!this.grid.has(key)) this.grid.set(key, []); this.grid.get(key).push(node); });
    this.abort = new AbortController();
    this.reduced = matchMedia('(prefers-reduced-motion:reduce)');
    this.active = false; this.frame = 0; this.focused = null; this.hovered = null; this.reading = false;
    this.labels = new Map(); this.relations = new Map(); this.pointers = new Map();
    this.fieldPaths = new Map();
    this.motion={elapsed:0,dt:16.67,pointer:{x:0,y:0,tx:0,ty:0,vx:0,vy:0,energy:0,targetEnergy:0}};
    this.gravity=new Map();
    this.fieldFocus = { x:0, y:0, amount:0 };
    this.camera = { x: 0, y: 0, z: .5 }; this.target = { ...this.camera }; this.velocity = { x: 0, y: 0 };
    this.stats = { total: this.nodes.length, visible: 0, candidates: 0, paintMs: 0, frames: 0 };
    this.canvas = document.createElement('canvas'); this.canvas.className = 'constellation-canvas'; this.canvas.setAttribute('aria-hidden', 'true');
    this.layer = document.createElement('div'); this.layer.className = 'constellation-labels';
    this.enterButton = document.createElement('button'); this.enterButton.className = 'constellation-enter'; this.enterButton.type = 'button'; this.enterButton.hidden = true;
    this.enterButton.addEventListener('click', () => this.focused && this.callbacks.enter?.(this.focused), { signal: this.abort.signal });
    host.replaceChildren(this.canvas, this.layer, this.enterButton);
    host.tabIndex = 0; host.setAttribute('role', 'group'); host.setAttribute('aria-label', 'Constellation. Drag to wander, scroll or pinch to approach. Tab to a thought; Enter to read. Arrow keys pan; plus and minus zoom.');
    this.ctx = this.canvas.getContext('2d'); this.measurements = new Map();
    this.resizeObserver = new ResizeObserver(() => this.resize()); this.resizeObserver.observe(host);
    this.resize();
    this.bind();
    document.fonts.ready.then(() => { if (!this.abort.signal.aborted) { this.measurements.clear(); this.wake(); } });
    this.fontObserver = new MutationObserver(() => { this.measurements.clear(); this.wake(); });
    this.fontObserver.observe(document.documentElement, { attributes:true, attributeFilter:['style'] });
    document.fonts.addEventListener('loadingdone', () => { this.measurements.clear(); this.wake(); }, { signal:this.abort.signal });
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    const first = !this.width;
    if (this.width) {
      const dx=(w-this.width)/2,dy=(h-this.height)/2;
      this.camera.x+=dx;this.camera.y+=dy;this.target.x+=dx;this.target.y+=dy;
      if(this.previous){this.previous.camera.x+=dx;this.previous.camera.y+=dy;}
    }
    this.width = w; this.height = h;
    this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * this.dpr); this.canvas.height = Math.round(h * this.dpr);
    if (first) this.overview(false);
    else if(this.reading&&this.focused) this.approach(this.focused,true);
    this.wake();
  }
  setActive(active) {
    this.active = active;
    if (active) { this.resize(); this.wake(); } else { this.stop(); clearTimeout(this.clickTimer); this.pointers.clear(); this.gesture = null; this.velocity = { x: 0, y: 0 }; }
  }
  stop() { cancelAnimationFrame(this.frame); this.frame = 0; this.lastTick=0; }
  destroy() { this.active = false; this.stop(); clearTimeout(this.clickTimer); this.resizeObserver.disconnect(); this.fontObserver.disconnect(); this.abort.abort(); this.host.replaceChildren(); }
  wake() {
    if (!this.active || document.hidden || this.frame) return;
    this.aliveUntil = performance.now() + (this.reduced.matches ? 0 : 2800);
    this.frame = requestAnimationFrame(time => this.tick(time));
  }
  tick(time) {
    this.frame = 0; if (!this.active || document.hidden) return;
    const dt = Math.min(40, time - (this.lastTick || time - 16.67)); this.lastTick = time;
    this.motion.dt=dt;this.motion.elapsed+=dt;
    const easing = 1 - Math.exp(-dt / 240);
    const pointer=this.motion.pointer,pe=1-Math.exp(-dt/140);
    pointer.x+=(pointer.tx-pointer.x)*pe;pointer.y+=(pointer.ty-pointer.y)*pe;
    pointer.energy+=(pointer.targetEnergy-pointer.energy)*pe;pointer.targetEnergy*=Math.exp(-dt/240);
    pointer.vx*=Math.exp(-dt/220);pointer.vy*=Math.exp(-dt/220);
    let moving = false;
    if (!this.gesture && Math.hypot(this.velocity.x, this.velocity.y) > .15) {
      this.target.x += this.velocity.x*dt/16.67; this.target.y += this.velocity.y*dt/16.67;
      const decay=Math.exp(-dt/160);this.velocity.x*=decay;this.velocity.y*=decay;moving=true;
    }
    for (const axis of ['x', 'y', 'z']) {
      const diff = this.target[axis] - this.camera[axis];
      if (Math.abs(diff) > (axis === 'z' ? .0002 : .15)) moving = true;
      this.camera[axis] = this.reduced.matches || this.gesture ? this.target[axis] : this.camera[axis] + diff * easing;
    }
    if(this.zoomAnchor&&!this.gesture){const a=this.zoomAnchor;this.camera.x=a.x-a.wx*this.camera.z;this.camera.y=a.y-a.wy*this.camera.z;if(Math.abs(this.camera.z-this.target.z)<.0002)this.zoomAnchor=null;}
    const focus = this.byId.get(this.focused || this.hovered);
    const strength = this.reduced.matches ? 0 : this.focused ? 1 : this.hovered ? .22 : 0;
    if (focus) {
      if (this.fieldFocus.amount < .01) { this.fieldFocus.x=focus.wx; this.fieldFocus.y=focus.wy; }
      this.fieldFocus.x += (focus.wx-this.fieldFocus.x)*easing;
      this.fieldFocus.y += (focus.wy-this.fieldFocus.y)*easing;
    }
    if (Math.abs(this.fieldFocus.amount-strength)>.002) moving=true;
    this.fieldFocus.amount += (strength-this.fieldFocus.amount)*easing;
    if(focus&&!this.gravity.has(focus.id))this.gravity.set(focus.id,{x:focus.wx,y:focus.wy,amount:0});
    this.gravity.forEach((g,id)=>{const goal=id===focus?.id?strength:0;g.amount+=(goal-g.amount)*(1-Math.exp(-dt/(goal?240:850)));if(!goal&&g.amount<.001)this.gravity.delete(id);});
    this.paint(this.motion.elapsed);
    const fading = [...this.relations.values()].some(edge => Math.abs(edge.opacity - edge.target) > .01) || [...this.labels.values()].some(label => Math.abs(label.opacity - label.target) > .015);
    if (moving || fading || !this.reduced.matches) this.frame = requestAnimationFrame(t => this.tick(t));
  }
  move(camera, animate = true) {
    this.zoomAnchor=null;this.velocity = { x: 0, y: 0 }; this.target = { ...camera };
    if (!animate || this.reduced.matches) this.camera = { ...camera };
    this.wake();
  }
  overview(animate = true) {
    const z = this.width < 680 ? .42 : .54;
    this.focused = null; this.hovered = null; this.reading = false; this.updateRelations();
    this.enterButton.hidden = true;
    this.move({ x: this.width / 2 - 230 * z, y: this.height / 2 - 100 * z, z }, animate);
  }
  fit() {
    const list = this.focused ? [...new Set([this.byId.get(this.focused), ...(this.adjacent.get(this.focused) || []).flatMap(edge => [edge.a, edge.b])])] : this.nodes;
    const xs = list.map(n => n.wx), ys = list.map(n => n.wy);
    const minX = Math.min(...xs) - 280, maxX = Math.max(...xs) + 280, minY = Math.min(...ys) - 120, maxY = Math.max(...ys) + 120;
    const z = Math.max(.045, Math.min(1.5, Math.min(this.width / (maxX - minX), this.height / (maxY - minY)) * .88));
    this.move({ x: this.width / 2 - (minX + maxX) / 2 * z, y: this.height / 2 - (minY + maxY) / 2 * z, z });
  }
  zoom(factor, x = this.width / 2, y = this.height / 2) {
    this.velocity={x:0,y:0};
    if(!this.zoomAnchor)this.target={...this.camera};
    const c = this.target, z = Math.max(.045, Math.min(3.5, c.z * factor)), ratio = z / c.z;
    const wx=(x-c.x)/c.z,wy=(y-c.y)/c.z;
    this.zoomAnchor={x,y,wx,wy};
    this.target = { x: x - (x - c.x) * ratio, y: y - (y - c.y) * ratio, z };
    this.wake();
  }
  approach(id, encounter = false) {
    const node = this.byId.get(id); if (!node) return;
    if (encounter && !this.reading) this.previous = { camera: { ...this.target }, focused: this.focused };
    this.reading = encounter; this.focused = id;
    const z = Math.max(encounter ? 1.15 : .95, Math.min(this.target.z, 1.7));
    this.move({ x: this.width * (encounter && this.width > 680 ? .32 : .5) - node.wx * z, y: this.height * (this.width < 680 && encounter ? .14 : .46) - node.wy * z, z });
    this.enterButton.hidden = encounter; this.enterButton.textContent = 'read ' + node.title + ' →';
    this.updateRelations(); this.callbacks.approach?.(id);
  }
  leave() {
    this.reading = false;
    if (this.previous) {
      this.focused = this.previous.focused; this.move(this.previous.camera); this.previous = null;
    }
    this.enterButton.hidden = !this.focused;
    if (this.focused) this.enterButton.textContent = 'read ' + this.byId.get(this.focused).title + ' →';
    this.updateRelations();
  }
  updateRelations() {
    this.relations.forEach(edge => { edge.target = 0; });
    const id = this.hovered || this.focused;
    const edges = this.adjacent.get(id) || [];
    (this.hovered && this.hovered !== this.focused ? edges.slice(0, 4) : edges).forEach(edge => {
      const current = this.relations.get(edge.key) || { ...edge, opacity: 0 };
      current.target = 1; this.relations.set(edge.key, current);
    });
    this.wake();
  }
  candidates() {
    const c = this.camera, left = (-c.x - 320) / c.z, right = (this.width - c.x + 320) / c.z;
    const top = (-c.y - 100) / c.z, bottom = (this.height - c.y + 100) / c.z;
    const found = [];
    for (let x = Math.floor(left / 512); x <= Math.floor(right / 512); x++) for (let y = Math.floor(top / 512); y <= Math.floor(bottom / 512); y++) {
      for (const node of this.grid.get(x + ',' + y) || []) if (node.wx >= left && node.wx <= right && node.wy >= top && node.wy <= bottom) found.push(node);
    }
    return found;
  }
  smooth(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / Math.max(.01, b - a))); return t * t * (3 - 2 * t); }
  field(node) {
    if (this.fieldPaths.has(node.id)) return this.fieldPaths.get(node.id);
    // Open, unequal line bundles, never closed regions or additional relationships.
    const paths=[], seed=node.seed, count=14+seed%17;
    const angle=(seed%1800/1000)-.95, cosine=Math.cos(angle), sine=Math.sin(angle);
    const length=440+seed%420, spread=3+(seed%9)*.8;
    for(let i=0;i<count;i++) {
      const h=ConstellationSpace.hash(node.id+':line:'+i), points=[];
      const start=-1+(h%16)/100, end=.55+(h%35)/100;
      for(let j=0;j<=28;j++) {
        const t=start+(end-start)*j/28;
        const x=t*length, y=Math.sin(t*2.6+(seed%628)/100)*(55+i*2.4)+(i-count*.42)*spread+t*t*(40+seed%110);
        points.push({x:node.wx+110+x*cosine-y*sine,y:node.wy+85+x*sine+y*cosine});
      }
      paths.push({points,alpha:i%9===0?.24:.055+(h%11)/170,width:i%9===0?1:.4+(h%4)*.13,broken:i%7===0});
    }
    // A few broken surveying strokes introduce another spatial register, without a grid.
    for(let i=0;i<4;i++) {
      const y=node.wy-260+i*63, x=node.wx-350+i*90;
      paths.push({points:[{x,y},{x:x+160+(seed%180),y:y+30},{x:x+230,y:y-36}],alpha:.13,width:.55,broken:true});
    }
    this.fieldPaths.set(node.id,paths);return paths;
  }
  deform(point) {
    let x=point.x,y=point.y;
    const time=this.reduced.matches?0:this.motion.elapsed/1000;
    // Coherent, slow vector displacement of cached line samples; no random regeneration.
    if(!this.reduced.matches){
      const u=point.x*.0017,v=point.y*.0021,t=time/23;
      x+=13*(Math.cos(v+t)*.7+Math.cos(u*.63-v*.8-t*.61)*.3);
      y+=11*(Math.sin(u-t*.73)*.65+Math.sin(v*.71+u*.4+t*.39)*.35);
    }
    this.gravity.forEach(g=>{
      const dx=point.x-g.x,dy=point.y-g.y,pull=Math.exp(-(dx*dx+dy*dy)/(2*420*420))*g.amount;
      x+=-dx*pull*.24+dy*pull*.09;y+=-dy*pull*.24-dx*pull*.09;
    });
    const p=this.motion.pointer;
    if(!this.reduced.matches){
      const wx=(p.x-this.camera.x)/this.camera.z,wy=(p.y-this.camera.y)/this.camera.z;
      const dx=point.x-wx,dy=point.y-wy,r=180/this.camera.z;
      const influence=Math.exp(-(dx*dx+dy*dy)/(2*r*r))*p.energy;
      x+=(p.vx*.7-dy*.025)*influence/this.camera.z;y+=(p.vy*.7+dx*.025)*influence/this.camera.z;
    }
    return {x,y};
  }
  typography(node,z,isFocus) {
    const approaching=this.smooth(.58,1.28,z);
    // Fixed presentation planes; no degree, citation count, or content length weighting.
    const plane=Math.max(.3,Math.min(1.9,((node.visualScale??(.76+(node.seed%5)*.07))-.60)*3));
    const distant=node.type==='concept'?14+Math.pow(plane,2.2)*55:13;
    const reading=node.type==='concept'?(isFocus?64:30):(isFocus?37:20);
    const maximum=isFocus&&this.width<680?Math.min(70,(this.width-42)/Math.max(4,node.title.length*.55)):this.width<680?92:230;
    const size=Math.max(14,Math.min(maximum,distant*(1-approaching)+reading*approaching));
    return {size,depth:plane,near:approaching,blur:isFocus?0:Math.max(0,(1-plane)*1.5)*(1-approaching),angle:node.type==='concept'?((node.seed%7)-3)*.7*(1-approaching):0};
  }
  paint(time = performance.now()) {
    if (!this.width || !this.height) return;
    const begun = performance.now(), ctx = this.ctx, c = this.camera;
    const style = getComputedStyle(this.host), ink = style.color;
    const headingFont = style.getPropertyValue('--appearance-heading').trim() || 'monospace';
    const bodyFont = style.getPropertyValue('--appearance-body').trim() || 'sans-serif';
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.width, this.height); ctx.fillStyle = ink; ctx.strokeStyle = ink;
    const project = node => ({ x: c.x + (node.wx ?? node.x) * c.z, y: c.y + (node.wy ?? node.y) * c.z });
    const candidates = this.candidates(); this.stats.candidates = candidates.length;
    const nearScale=this.smooth(.58,1.28,c.z);
    const fieldNodes=candidates.filter(node=>node.type==='concept'&&(node.visualScale>1.07||node.seed%4===0||node.id===this.focused)).sort((a,b)=>Number(b.id===this.focused)-Number(a.id===this.focused)||a.seed-b.seed).slice(0,4);
    for(const node of fieldNodes) {
      for(const path of this.field(node)) {
        ctx.globalAlpha=path.alpha*(1-nearScale*.55)*(this.reading ? .65 : 1);
        ctx.lineWidth=path.width;ctx.setLineDash(path.broken?[2,9,14,22]:[]);
        ctx.beginPath();
        path.points.forEach((point,i)=>{const p=project(this.deform(point));if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});ctx.stroke();
      }
    }
    ctx.setLineDash([]);
    const near = new Set([this.focused, this.hovered]);
    this.relations.forEach((edge, key) => {
      edge.opacity += (edge.target - edge.opacity) * (this.reduced.matches ? 1 : 1-Math.exp(-this.motion.dt/320));
      if (!edge.target && edge.opacity < .008) { this.relations.delete(key); return; }
      near.add(edge.a.id); near.add(edge.b.id);
      const a = project(edge.a), b = project(edge.b);
      ctx.globalAlpha = edge.opacity * .45; ctx.lineWidth = .7;
      const bend = ((ConstellationSpace.hash(edge.key) % 100) - 50) * (1.4-nearScale*.5);
      ctx.beginPath();ctx.moveTo(a.x,a.y);
      const progress=this.reduced.matches?1:this.smooth(0,1,edge.opacity);
      for(let i=1;i<=32;i++){const t=i/32*progress,u=1-t;ctx.lineTo(u*u*u*a.x+3*u*u*t*(a.x+(b.x-a.x)*.35)+3*u*t*t*(a.x+(b.x-a.x)*.7)+t*t*t*b.x,u*u*u*a.y+3*u*u*t*(a.y+(b.y-a.y)*.35+bend)+3*u*t*t*(a.y+(b.y-a.y)*.7+bend)+t*t*t*b.y);}ctx.stroke();
    });
    const boxes = new Map(), used = new Set();
    const sorted = candidates.map(node => ({ node, priority: (node.id === this.focused ? 10000 : node.id === this.hovered ? 9000 : 0) + (near.has(node.id) ? 1000 : 0) + (node.labelPriority ?? (node.type === 'concept' ? 100 : 0)) + (this.labels.has(node.id) ? 8 : 0) })).sort((a, b) => b.priority - a.priority || a.node.seed - b.node.seed);
    for (const { node } of sorted) {
      const isFocus = node.id === this.focused || node.id === this.hovered;
      const range = node.visibilityRange || (node.type === 'concept' ? [.1, .45] : [.65, 1.25]);
      let opacity = this.smooth(range[0], range[1], c.z);
      if (near.has(node.id)) opacity = Math.max(opacity, .8);
      if (isFocus) opacity = 1;
      if (this.focused && !near.has(node.id)) opacity *= .18;
      if (node.visualTreatment === 'quiet' && !near.has(node.id)) opacity *= .65;
      if (opacity < (this.labels.has(node.id)?.02:.045)) continue;
      const p = project(node), concept = node.type === 'concept';
      const treatment=this.typography(node,c.z,isFocus);
      const previousLabel=this.labels.get(node.id),blend=this.reduced.matches?1:1-Math.exp(-this.motion.dt/170);
      const size=previousLabel?.size!=null?previousLabel.size+(treatment.size-previousLabel.size)*blend:treatment.size;
      if (!isFocus) opacity*=Math.max(.26,Math.min(.93,.32+treatment.depth*.35));
      const font = (concept ? headingFont : bodyFont), key = node.id + ':' + Math.round(size) + ':' + font;
      if (!this.measurements.has(key)) { ctx.font = size + 'px ' + font; this.measurements.set(key, ctx.measureText(node.title).width); }
      const maxWidth=isFocus?(this.reading&&this.width>680?this.width*.55:this.width-32):Math.max(this.width-32,this.measurements.get(key)+16);
      const width = Math.min(maxWidth, this.measurements.get(key) + 16), height = size * (width < this.measurements.get(key) ? 2.5 : 1.25) + 12;
      const box = { l: p.x - width / 2 - 16, r: p.x + width / 2 + 16, t: p.y - height / 2 - 10, b: p.y + height / 2 + 10 };
      if (!isFocus && (p.x < 20 || p.x > this.width - 20 || p.y < 20 || p.y > this.height - 20)) continue;
      if (box.r < 0 || box.l > this.width || box.b < 0 || box.t > this.height) continue;
      const keys = [];
      for (let x = Math.floor(box.l / 96); x <= Math.floor(box.r / 96); x++) for (let y = Math.floor(box.t / 96); y <= Math.floor(box.b / 96); y++) keys.push(x + ',' + y);
      const conflict = keys.some(key => (boxes.get(key) || []).some(other => box.l < other.r && box.r > other.l && box.t < other.b && box.b > other.t));
      if (conflict && !isFocus) continue;
      keys.forEach(key => { if (!boxes.has(key)) boxes.set(key, []); boxes.get(key).push(box); });
      used.add(node.id);
      let label = this.labels.get(node.id);
      if (!label) {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'constellation-label'; button.dataset.constellationNode = node.id; button.dataset.type = node.type; const text=document.createElement('span');text.textContent=node.title;button.append(text); button.setAttribute('aria-label', node.title + ', ' + node.type);
        this.layer.append(button); label = { button, opacity: this.reduced.matches ? opacity : 0, target: opacity }; this.labels.set(node.id, label);
      }
      label.size=size;label.target = opacity;
      const phase=node.seed%6283/1000,t=this.motion.elapsed/1000;
      const calm=isFocus||this.reading||this.hovered===node.id?0:1;
      label.flow=label.flow??calm;label.flow+=(calm-label.flow)*(this.reduced.matches?1:1-Math.exp(-this.motion.dt/340));
      const amplitude=this.reduced.matches?0:label.flow*(1-treatment.near*.8);
      const text=label.button.querySelector('span');
      text.style.transform='translate('+Math.sin(t/7+phase)*1.7*amplitude+'px,'+Math.cos(t/9+phase)*1.3*amplitude+'px) rotate('+Math.sin(t/13+phase)*.25*amplitude+'deg)';
      opacity*=1-(.025+.025*Math.sin(t/11+phase))*amplitude;
      label.target=opacity;
      label.button.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) translate(-50%,-50%) rotate('+treatment.angle+'deg)';
      label.button.style.fontSize = size + 'px'; label.button.style.maxWidth = Math.max(100,maxWidth) + 'px';
      label.button.style.filter='blur('+treatment.blur+'px)';
      label.button.style.letterSpacing=(-.055*(1-treatment.near)-.012*treatment.near)+'em';
      label.button.classList.toggle('is-current', isFocus);
    }
    this.labels.forEach((label, id) => {
      if (!used.has(id)) label.target = 0;
      label.opacity += (label.target - label.opacity) * (this.reduced.matches ? 1 : 1-Math.exp(-this.motion.dt/180));
      label.button.style.opacity = label.opacity;
      label.button.style.pointerEvents = label.target > .1 ? 'auto' : 'none'; label.button.tabIndex = label.target > .1 ? 0 : -1;
      label.button.setAttribute('aria-hidden', String(label.target <= .1));
      if (!used.has(id) && label.opacity < .015) { label.button.remove(); this.labels.delete(id); }
    });
    ctx.globalAlpha = 1;
    this.stats.visible = used.size; this.stats.paintMs = performance.now() - begun; this.stats.frames++;
  }
  bind() {
    const on = (node, type, fn, options = {}) => node.addEventListener(type, fn, { ...options, signal: this.abort.signal });
    const identify = target => target.closest('[data-constellation-node]')?.dataset.constellationNode;
    on(this.layer, 'pointerover', event => { const id = identify(event.target); if (id) { this.hovered = id; this.updateRelations(); } });
    on(this.layer, 'pointerout', event => { if (!event.relatedTarget?.closest?.('[data-constellation-node]')) { this.hovered = null; this.updateRelations(); } });
    on(this.layer, 'focusin', event => { this.hovered = identify(event.target); this.updateRelations(); });
    on(this.layer, 'focusout', () => { this.hovered = null; this.updateRelations(); });
    on(this.layer, 'click', event => {
      const id = identify(event.target); clearTimeout(this.clickTimer);
      if (id && event.detail < 2 && performance.now() > (this.suppressUntil || 0)) this.clickTimer = setTimeout(() => { if (this.active) this.approach(id); }, 190);
    });
    on(this.layer, 'dblclick', event => { clearTimeout(this.clickTimer); const id = identify(event.target); if (id) this.callbacks.enter?.(id); });
    on(this.host, 'wheel', event => { event.preventDefault(); const b = this.host.getBoundingClientRect(); this.zoom(Math.exp(-Math.max(-180, Math.min(180, event.deltaY)) * .002), event.clientX - b.left, event.clientY - b.top); }, { passive: false });
    on(this.host, 'keydown', event => {
      const id = identify(event.target);
      if (id && ['Enter', ' '].includes(event.key)) { event.preventDefault(); this.callbacks.enter?.(id); return; }
      if (event.target !== this.host) return;
      const pan = { ArrowLeft: [65, 0], ArrowRight: [-65, 0], ArrowUp: [0, 65], ArrowDown: [0, -65] }[event.key];
      if (pan) { event.preventDefault(); this.move({ ...this.target, x: this.target.x + pan[0], y: this.target.y + pan[1] }); }
      if (['+', '=', '-'].includes(event.key)) { event.preventDefault(); this.zoom(event.key === '-' ? .8 : 1.25); }
    });
    on(this.host, 'pointerdown', event => {
      if (event.button || event.target.closest('.constellation-enter')) return;
      this.zoomAnchor=null;this.target={...this.camera};this.velocity = { x: 0, y: 0 }; this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      // Capture on the original target, preserving native click/double-click semantics for text.
      event.target.setPointerCapture(event.pointerId);
      this.gesture = { x: event.clientX, y: event.clientY, tx: this.target.x, ty: this.target.y, lastX: event.clientX, lastY: event.clientY, moved: false };
      if (this.pointers.size === 2) { const [a,b] = [...this.pointers.values()]; this.gesture = { pinch: true, distance: Math.hypot(a.x-b.x,a.y-b.y), cx: (a.x+b.x)/2, cy:(a.y+b.y)/2, moved: true }; }
    });
    on(this.host, 'pointermove', event => {
      const box=this.host.getBoundingClientRect(),p=this.motion.pointer,now=performance.now(),elapsed=Math.max(8,now-(p.last||now-16));
      const x=event.clientX-box.left,y=event.clientY-box.top;
      p.vx=Math.max(-24,Math.min(24,(x-p.tx)*16.67/elapsed));p.vy=Math.max(-24,Math.min(24,(y-p.ty)*16.67/elapsed));
      p.targetEnergy=Math.min(1,Math.hypot(p.vx,p.vy)/18);p.tx=x;p.ty=y;p.last=now;this.wake();
      if (!this.pointers.has(event.pointerId) || !this.gesture) return;
      this.pointers.set(event.pointerId, { x:event.clientX, y:event.clientY });
      const g = this.gesture;
      if (g.pinch && this.pointers.size === 2) {
        const [a,b] = [...this.pointers.values()], distance = Math.hypot(a.x-b.x,a.y-b.y), cx=(a.x+b.x)/2, cy=(a.y+b.y)/2, box=this.host.getBoundingClientRect();
        this.zoom(distance/Math.max(1,g.distance),cx-box.left,cy-box.top); this.target.x += cx-g.cx; this.target.y += cy-g.cy;
        Object.assign(g,{distance,cx,cy});
      } else if (!g.pinch) {
        const dx=event.clientX-g.x,dy=event.clientY-g.y;
        if (Math.hypot(dx,dy)>5) g.moved=true;
        if (g.moved) { this.zoomAnchor=null; this.target.x=g.tx+dx;this.target.y=g.ty+dy;this.velocity={x:Math.max(-12,Math.min(12,(event.clientX-g.lastX)*16.67/elapsed*.5)),y:Math.max(-12,Math.min(12,(event.clientY-g.lastY)*16.67/elapsed*.5))}; }
        g.lastX=event.clientX;g.lastY=event.clientY;
      }
      this.camera={...this.target};this.wake();
    });
    const end = event => { if(this.gesture?.moved)this.suppressUntil=performance.now()+200;this.pointers.delete(event.pointerId);this.gesture=null;if(this.reduced.matches)this.velocity={x:0,y:0};this.wake(); };
    on(this.host,'pointerleave',()=>{this.motion.pointer.targetEnergy=0;});
    on(this.host,'pointerup',end);on(this.host,'pointercancel',end);
    on(document,'visibilitychange',()=>{if(document.hidden)this.stop();else this.wake();});
    on(this.reduced,'change',()=>{this.velocity={x:0,y:0};this.wake();});
  }
}
window.ConstellationSpace = ConstellationSpace;

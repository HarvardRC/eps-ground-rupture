// Schematic cross sections for Lessons 3 and 4. Nothing here estimates a
// measured width, fracture path, timing or individual particle trajectory.
(() => {
  'use strict';
  const panel = document.getElementById('layers');
  const tools = panel.querySelector('.layer-tools');
  tools.innerHTML = '<button type="button" class="primary">Play both</button>' +
    '<button type="button" aria-label="Before slip">Before<span> slip</span></button>' +
    '<button type="button" aria-label="After slip">After<span> slip</span></button>' +
    '<span class="small" role="status"></span>';
  const [play,before,after] = tools.querySelectorAll('button');
  const status = tools.querySelector('[role=status]');
  const smooth = n => {
    const t = Math.max(0,Math.min(1,n));
    return t*t*(3-2*t);
  };
  function illustration(figure, index) {
    const dip = Number(figure.dataset.dip);
    const ridge = figure.dataset.form === 'ridge';
    const step = figure.dataset.form === 'step';
    const radians = dip*Math.PI/180;
    const dx = 44*Math.cos(radians), dy = 44*Math.sin(radians);
    const tan = Math.tan(radians);
    const id = 'layer-rock-'+index;
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 400 242');
    svg.setAttribute('role','img');
    const description = ridge ? 'The row folds into a broad mound between two breaks that tilt in opposite directions.'
      : step ? 'The two level halves of the row separate at a single steep break.'
      : 'The grains on the left rise together, then each successive grain rises a little less across a sloping band.';
    svg.setAttribute('aria-label',dip+'° fault. '+description);
    svg.innerHTML = `
      <defs>
        <pattern id="${id}" width="55" height="34" patternUnits="userSpaceOnUse">
          <path d="M3 9l11 -4 7 6 -10 4ZM29 24l7 -6 10 3 -8 7Z" fill="#153252" opacity=".24"/>
          <path d="M19 32l4 -7 7 4 -3 3ZM36 8l10 -6 7 4 -10 5Z" fill="#fff" opacity=".45"/>
        </pattern>
        <pattern id="${id}-soil" width="15" height="13" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.7" fill="#805124" opacity=".35"/>
          <circle cx="11" cy="10" r="1.5" fill="#805124" opacity=".35"/>
        </pattern>
      </defs>
      <rect width="400" height="242" fill="#e9f3fa"/>
      <g fill="#ceddec">
        <rect y="164" width="400" height="78"/>
        <rect y="164" width="400" height="78" fill="url(#${id})"/>
      </g>
      <g class="block">
        <path d="M-50 164H190L${190-150/tan} 314H-50Z" fill="#357b77"/>
        <path d="M-50 164H190L${190-150/tan} 314H-50Z" fill="url(#${id})"/>
        <path d="M-50 173H23L59 183L107 171L143 176" stroke="#a6dbd2" stroke-width="6" fill="none" opacity=".5"/>
      </g>
      <defs><path class="soil" id="${id}-cover"/></defs>
      <use href="#${id}-cover" fill="#f3d2a0"/>
      <use href="#${id}-cover" fill="url(#${id}-soil)"/>
      <path class="stripe" stroke="#c17b40" stroke-width="8" fill="none"/>
      <path class="surface-line" stroke="#4f361c" stroke-width="4" stroke-linejoin="round" fill="none"/>
      <g class="row-grains" fill="#ffcf4c" stroke="#694014" stroke-width="2">
        ${Array.from({length:28},()=>'<circle r="7"/>').join('')}
      </g>
      <path class="breaks" stroke="#683535" stroke-width="4" stroke-dasharray="7 5" fill="none"/>
      <path class="base" fill="none" stroke="#1b3858" stroke-width="5" stroke-linecap="round"/>
      <path class="arrow" d="M-21 0H20M8 -10L20 0L8 10" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(316 194)">
        <rect width="74" height="39" fill="#1b3858" rx="6"/>
        <text x="37" y="28" fill="white" text-anchor="middle" font-size="24" font-weight="700">${dip}°</text>
      </g>`;
    figure.querySelector('figcaption').after(svg);
    const part = name => svg.querySelector('.'+name);
    const block = part('block'), surface = part('surface-line'), soil = part('soil');
    const stripe = part('stripe'), base = part('base'), breaks = part('breaks'), arrow = part('arrow');
    const grains = [...part('row-grains').children];
    // The break meets the base of the sediment at (190,164). Material on
    // the upper side moves up and right, parallel to the inclined contact.
    return function draw(t) {
      const vx = dx*t, vy = dy*t;
      const edge = 190+vx, top = 164-vy;
      block.setAttribute('transform',`translate(${vx} ${-vy})`);
      arrow.setAttribute('transform',`translate(${53+vx} ${(dip === 20 ? 184 : 201)-vy}) rotate(${-dip})`);
      base.setAttribute('d',`M${190-80/tan} 244L${edge} ${top}`);
      function point(x,y) {
        const split = 190+(164-y)/tan;
        if (step) return x < split ? [x+vx,y-vy] : [x,y];
        const f = ridge ? smooth((x-68)/245) : smooth((x-split+90)/180);
        const fold = ridge ? 49*t*Math.sin(Math.PI*f) : 0;
        return [x+vx*(1-f), y-vy*(1-f)-fold];
      }
      function layer(y) {
        if (step) {
          const split = 190+(164-y)/tan;
          return `M0 ${y-vy}H${split+vx}L${split} ${y}H400`;
        }
        const points = [];
        for (let x=-52; x<=404; x+=6) points.push(point(x,y));
        return 'M'+points.join('L');
      }
      const outline = layer(86);
      surface.setAttribute('d',outline);
      soil.setAttribute('d',outline+`V164H190L${edge} ${top}H-52Z`);
      stripe.setAttribute('d',layer(139));
      grains.forEach((circle,i) => {
        const [x,y] = point(i*17-44,111);
        circle.setAttribute('cx',x);
        circle.setAttribute('cy',y);
      });
      // Dashed lines indicate distinct breaks. The weak ramp has no single
      // sharp cut through the gold row. The upper segments stop at the surface.
      const upper = point(312,86), opposite = point(68,86);
      breaks.setAttribute('d',ridge ? `M${opposite}L${edge} ${top}L${upper}` :
        step ? `M${edge} ${top}L${190+78/tan+vx} ${86-vy}` : '');
      breaks.setAttribute('opacity',Math.min(1,t*3));
    };
  }
  const diagrams = [...panel.querySelectorAll('figure[data-form]')].map(illustration);
  let progress, frame;
  function draw(t) {
    progress = t;
    diagrams.forEach(render => render(t));
  }
  function stopAt(t) {
    cancelAnimationFrame(frame);
    frame = 0;
    draw(t);
    play.textContent = t > 0 && t < 1 ? 'Resume' : 'Play both';
    before.setAttribute('aria-pressed',String(t === 0));
    after.setAttribute('aria-pressed',String(t === 1));
    status.textContent = t === 0 ? 'Both rows start level.' : t === 1 ? 'Compare the gold rows.' : 'Paused during slip.';
  }
  function reveal() {
    const images = [...panel.querySelectorAll('figure svg')];
    if (images.at(-1).getBoundingClientRect().bottom > innerHeight || images[0].getBoundingClientRect().top < 0)
      tools.scrollIntoView({block:'start'});
  }
  before.onclick = () => { stopAt(0); reveal(); };
  after.onclick = () => { stopAt(1); reveal(); };
  play.onclick = () => {
    if (frame) return stopAt(progress);
    const from = progress === 1 ? 0 : progress;
    const start = performance.now()+(from ? 0 : 400);
    draw(from);
    play.textContent = 'Pause';
    status.textContent = 'Follow the gold rows.';
    for (const button of [before,after]) button.setAttribute('aria-pressed','false');
    reveal();
    function advance(now) {
      const t = from + Math.max(0,now-start)/4200;
      if (t >= 1) return stopAt(1);
      draw(t);
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  };
  function pause() { if (frame) stopAt(progress); }
  document.addEventListener('visibilitychange',() => { if (document.hidden) pause(); });
  window.addEventListener('pagehide',pause);
  stopAt(1);
  tools.hidden = false;
})();

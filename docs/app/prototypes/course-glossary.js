// The local explanations use the study's names and point to its published glossary.
(() => {
  'use strict';
  const glossary = 'https://harvardrc.github.io/eps-ground-rupture/glossary/';
  const main = document.querySelector('main');
  const topics = {
    'Shapes at the surface': {
      scarp: ['Scarp', 'scarp', 'A change in ground level or slope caused by movement along a fault. From the side, it can look like a ramp, a ridge or a step.', 'scarp|scarps|fault scarp'],
      monoclinal: ['Ramp · Monoclinal', 'monoclinal', 'A smooth bend from one level of ground to another. Look for a continuous slope like a wheelchair ramp.', 'ramp|ramps|monoclinal'],
      'pressure-ridge': ['Ridge · Pressure Ridge', 'pressure-ridge', 'Squeezing pushes the ground up into a mound. Its top can stand above the ground on both sides. In these lessons, “ridge” is short for “pressure ridge”.', 'ridge|ridges|pressure ridge|pressure ridges'],
      simple: ['Step · Simple', 'simple', 'An abrupt change in ground level, like a stair step. The steep edge can lean out over the ground below.', 'step|steps|simple'],
      collapse: ['Collapse', 'collapse', 'Part of a slope gives way. Grains can slide down or a block can break off. The top may keep rising as the rock below moves.', 'collapse|collapses|partial collapse|collapsed|slope failure|local failure'],
      slump: ['Slump', 'collapse', 'Part of a slope slides down and can tilt as it moves. A short, flatter stretch may appear on the slope where the material settled.', 'slump|slumps|slumped|slumping'],
      fold: ['Folding', 'pressure-ridge', 'Layers bend as they are squeezed, like a rug that buckles when you push its ends together.', 'folding|fold|folds|folded|buckle|buckles|buckling'],
      'monoclinal-collapse': ['Monoclinal Collapse', 'collapse', 'A ramp with a section of the slope that has slipped or fallen down. The rest of the bend can still be visible.', 'monoclinal collapse|ramp collapse'],
      'pressure-ridge-collapse': ['Pressure Ridge Collapse', 'collapse', 'Part of the side of a ridge has given way. The mound can still have a high point above both sides.', 'pressure ridge collapse|ridge collapse'],
      'simple-collapse': ['Simple Collapse', 'collapse', 'A step whose steep edge has partly broken away. Material can collect at the bottom of the step.', 'simple collapse|step collapse'],
      crest: ['Crest', 'scarp-height', 'The top of a raised area. In a side view, look for the highest point on the outline of the ground.', 'crest|crests|highest point'],
      slope: ['Slope', 'scarp-dip', 'A stretch of ground that rises or falls. A steeper slope changes height more quickly over the same distance across.', 'slope|slopes'],
      face: ['Scarp face', 'scarp-dip', 'The sloping or steep side of a scarp, from its top to the lower ground.', 'face|faces|scarp face'],
      foot: ['Foot of a slope', 'scarp-dip', 'The bottom of the slope, where it meets the lower, flatter ground.', 'foot|toe|base of the slope|base of the scarp'],
      lip: ['Overhang', 'simple', 'A projecting edge. Imagine dropping a pebble from the edge of the step. It would land beyond the base of the face.', 'overhang|overhangs|overhanging|lip'],
      profile: ['Surface profile', 'what-gets-measured', 'The outline you see when looking at the ground from the side. Follow it across the picture to see how the height changes.', 'profile|profiles|surface profile|side view']
    },
    'Faults and movement': {
      earthquake: ['Earthquake', 'fault', 'When rocks suddenly slide past each other along a break, they release energy that shakes the ground.', 'earthquake|earthquakes'],
      fault: ['Fault', 'fault', 'A break in rock where the two sides can move past each other. The dark sloping line in the rock drawings shows this break from the side.', 'fault|faults'],
      backthrust: ['Backthrust', 'pressure-ridge', 'A second fault that tilts the opposite way from the main one. Squeezing can lift the ground between these two breaks into a ridge.', 'backthrust|backthrusts'],
      distributed: ['Distributed shear', 'monoclinal', 'Many small shifts spread across a band of ground. Imagine a stack of cards with each card slid a little farther than the one below. Together their edges make a slope.', 'distributed shear'],
      block: ['Rock block', 'fault', 'A large piece of rock that moves as a unit. A fault separates the two blocks in the drawings.', 'rock block|rock blocks|blocks of rock|upper block|lower block'],
      rupture: ['Surface rupture', 'scarp', 'Movement along a fault reaches the ground surface. It can leave a crack, a step or a broader bend.', 'surface rupture|ground rupture'],
      angle: ['Fault angle · Fault dip', 'fault-dip', 'How steeply the fault is tilted, measured from horizontal. In these experiments, 20° and 30° are shallow, 40° and 45° are moderately dipping, and angles of 50° or more are steep.', 'fault angle|fault angles|fault dip|fault-dip'],
      slip: ['Fault slip', 'slip', 'How far the rocks slide past each other along the fault. Imagine a stripe crossing the break. Measure the gap between its two halves along the break.', 'slip|fault slip|slipped|slips'],
      uplift: ['Upward movement', 'vd-hw', 'How far one block of rock rises relative to the other. If the block slides up a gentle slope, only a small part of the slide is upward.', 'upward movement|vertical displacement|vertical uplift'],
      tip: ['Fault tip', 'unruptured-sediment', 'The end of a fault. Here it means the upper end of the break that the researchers put into the model before any movement.', 'fault tip|its tip'],
      hanging: ['Hanging wall and footwall', 'hanging-wall', 'Imagine a tunnel along the tilted fault. The rock above your head is the hanging wall. The rock under your feet is the footwall.', 'hanging wall|footwall'],
      thrust: ['Thrust and reverse faults', 'thrust-reverse', 'Squeezing pushes the block above a tilted fault up over the other block. When the fault tilts at a low angle, usually less than about 45°, it is called a thrust fault.', 'thrust fault|reverse fault|thrust faults|reverse faults']
    },
    'Sediment and grains': {
      sediment: ['Sediment', 'the-sediment-conditions', 'Small pieces of material such as sand, gravel, silt or clay. In these experiments, the sediment lies above solid rock and can bend or break as the rock moves.', 'sediment|sediments'],
      depth: ['Sediment depth', 'sediment-depth', 'The thickness of the sediment above solid rock, measured from top to bottom before the fault moves.', 'sediment depth|sediment thickness|thickness'],
      grain: ['Grain', 'dem', 'One tiny piece of material, like a grain of sand. In these drawings a circle stands for a small amount of ground that can move and push on its neighbors.', 'grain|grains'],
      layer: ['Sediment layer', 'set', 'A band of material laid down above another. In the movies, colored stripes let you follow how the bands bend.', 'layer|layers|sediment layer|sediment layers'],
      density: ['Density · Packing', 'sediment-strength', 'How tightly the grains are packed. For the same kind of grains, a denser pile has less empty space between them.', 'density|medium-density|packing|densely packed|dense|equally packed'],
      strength: ['Sediment strength', 'sediment-strength', 'How well the sediment holds together when pulled apart. Grains can be tightly packed and still be easy to separate.', 'strength|strengths|sediment strength'],
      cohesion: ['Cohesion', 'cohesion', 'How strongly the grains stick to one another. Think of the difference between a ball of damp sand that holds its shape and dry sand that falls apart.', 'cohesion|cohesive'],
      bond: ['Bond', 'cohesion', 'A connection that holds two grains together like a dab of glue. Enough pulling or sliding force can break it.', 'bond|bonds'],
      crust: ['Cohesive top unit', 'set', 'A firm crust above weaker material. Grains in the top layer hold together more strongly than the grains underneath.', 'cohesive top unit|cohesive top layer|crust'],
      layered: ['Layered sediment', 'set', 'The model has layers of different strengths. A stronger layer resists being pulled apart more than a weaker one.', 'layered|heterogeneous|layered sediment'],
      uniform: ['Uniform sediment', 'set', 'The model uses the same kind of sediment with the same properties from top to bottom.', 'homogeneous|uniform sediment']
    },
    'Reading the movie key': {
      particles: ['Particle', 'dem', 'A small disk that represents a bit of soil or rock in the model. The computer follows each disk as its neighbors push or pull on it.', 'particle|particles'],
      contacts: ['Contact', 'dem', 'A place where two grains interact. One grain can touch several neighbors, so it can have several contacts.', 'contact|contacts'],
      model: ['Contact model name', 'dem', 'The rule the computer uses to work out how two touching pieces push against each other or slide. Light blue and green identify different rules in the movie.', 'contact model name|contact model|contact models'],
      state: ['Contact pb_state', 'cohesion', 'The movie’s label for the condition of a bond. Red means it held, purple means it broke by sliding and dark blue means it broke by pulling apart.', 'contact pb_state|pb_state|bond state'],
      bonded: ['Bonded', 'cohesion', 'The connection still holds two grains together. It appears red in the bond view.', 'bonded'],
      unbonded: ['Unbonded', 'cohesion', 'The grains have no bond holding them together. They can still touch and push against each other.', 'unbonded'],
      shear: ['Shear', 'cohesion', 'Forces try to slide one grain past another, like rubbing your palms together. Purple marks show where this broke a bond.', 'shear|shearing|broke by sliding'],
      tension: ['Tension', 'cohesion', 'A pull that tries to separate two grains. Dark blue marks show where the pull broke a bond.', 'tension|tensile|broke by pulling'],
      linear: ['Linear rule', 'dem', 'Imagine a tiny spring between touching grains. Double the squeeze and the spring pushes back twice as hard. The rule also accounts for friction.', 'linear|linear rule'],
      joint: ['Smooth joint rule', 'dem', 'The model uses a chosen surface to guide sliding, like a seam through the rock. The movie calls this rule “smoothjoint”.', 'smoothjoint|smooth joint|smooth joint rule|joint'],
      active: ['Active', 'dem', 'The computer is using this rule at the contact right now. The word describes the rule, while the bond colors tell you whether a bond broke.', 'active'],
      friction: ['Friction', 'dem', 'Resistance to sliding where two surfaces touch. Try sliding your palms together, then press harder and feel how the resistance changes.', 'friction'],
      wall: ['Wall fric', 'dem', 'The movie’s setting for friction between a grain and a wall. At the same pressure a larger value makes sliding harder.', 'wall fric'],
      boundary: ['Model wall', 'dem', 'A boundary that keeps the particles in the simulation. Moving a wall can push the particles next to it.', 'model wall|walls'],
      facets: ['Facet', 'dem', 'One straight piece of a wall in the model. Several facets can form the floor and sides of a container for the grains.', 'facet|facets']
    },
    'Measurements and experiments': {
      height: ['Scarp height', 'scarp-height', 'Measure straight up from the level of the flat ground on the lower side to the highest point of the scarp.', 'scarp height|height|heights'],
      width: ['Deformation zone width · DZW', 'dzw', 'The distance straight across the disturbed ground, from the first change on the raised side to the base of the slope on the lower side.', 'deformation zone width|disturbed width|width of the disturbed ground|width|widths|DZW'],
      zone: ['Deformation zone · DZ', 'dzw', 'The main stretch of ground that changed shape. It can extend well beyond the steep part of a slope.', 'deformation zone|disturbed ground|disturbed strip|disturbed surface|DZ'],
      start: ['DZ begin', 'dzw', 'The first point where the ground on the raised side departs from its original level. This is one end of the width measurement.', 'dz begin'],
      end: ['DZ end', 'dzw', 'The point where the scarp meets the lower ground. This is the other end of the width measurement.', 'dz end'],
      deformation: ['Deformation', 'what-gets-measured', 'A change in shape. The ground can bend, stretch or crumple as rock moves beneath it.', 'deformation|deform|deforms|deformed'],
      dip: ['Scarp dip', 'scarp-dip', 'The angle between a level line and the line from the foot of the scarp to its top. This measures the face you see at the surface.', 'scarp dip|scarp-dip|angle of the face'],
      horizontal: ['Horizontal', 'what-gets-measured', 'Level, like the surface of still water. In a side view, measure straight across.', 'horizontal|horizontally'],
      vertical: ['Vertical', 'what-gets-measured', 'Straight up and down, like a string with a weight hanging from the end.', 'vertical|vertically'],
      ruler: ['Scale', 'what-gets-measured', 'How much distance a length on the drawing represents. When two rulers have the same scale, 1 meter takes up the same space on each.', 'scale'],
      protractor: ['Protractor', 'scarp-dip', 'A tool for measuring angles in degrees. Place its center at the corner and line up its zero mark with one side of the angle. Read the number where the other side crosses the scale.', 'protractor'],
      surveyor: ['Surveyor', 'what-gets-measured', 'Someone who measures the positions and heights of points on the ground. Measurements like these can show how the ground changes across a slope.', 'surveyor'],
      provisional: ['Provisional measurement', 'scarp-dip', 'A measurement that still needs checking. Scarp-dip results remain provisional while we confirm that this data release contains the approved corrections.', 'provisional'],
      frame: ['Movie frame', 'model-stage', 'One picture in a movie. A stage is a saved observation in the data. We need a matching record to know which picture shows that stage.', 'frame|frames'],
      simulation: ['Simulation', 'dem', 'A computer experiment that represents how a real system might behave. Here the computer works out how many small pieces of ground move together.', 'simulation|simulations|simulated'],
      experiment: ['Experiment · Run', 'model-stage', 'One complete simulation with a chosen fault angle and sediment conditions. The researchers take many readings during each run.', 'experiment|experiments|run|runs'],
      stage: ['Stage', 'model-stage', 'One saved moment in a simulation, like a photograph. Stage numbers put the observations in order as slip increases.', 'simulation stage|stage|stages|saved observation|saved observations'],
      dem: ['Distinct element method · DEM', 'dem', 'A way to model the ground by tracking many individual particles and calculating how they interact when they meet.', 'distinct element method|DEM'],
      vision: ['Computer vision · CV', 'abbreviations-at-a-glance', 'A way for a computer to find features in a picture. In this study it located points on the ground surface so the researchers could measure the shape.', 'computer vision|CV']
    }
  };

  const entries = Object.assign({}, ...Object.values(topics));
  // The Lesson 1 condition button combines a thickness with a packing description.
  entries.conditions = ['Sediment depth and density', 'the-sediment-conditions',
    'The number of meters tells you how thick the sediment is above the rock. Dense sediment has grains packed closer together than medium-density sediment.', ''];
  const related = {
    'the-sediment-conditions':'Sediment conditions', 'what-gets-measured':'What gets measured',
    'unruptured-sediment':'Sediment above the fault tip', 'set':'Uniform and layered sediment',
    'abbreviations-at-a-glance':'Abbreviations', 'dem':'How the simulation works',
    'scarp':'Fault scarp', 'scarp-height':'Scarp height', 'scarp-dip':'Scarp dip',
    'simple':'Simple scarp', 'cohesion':'Cohesion', 'fault':'Faults', 'dzw':'Deformation zone width',
    'model-stage':'Experiments and stages', 'collapse':'Collapse variants', 'pressure-ridge':'Pressure ridges',
    'monoclinal':'Monoclinal scarps'
  };
  const direct = new Set(['scarp','monoclinal','pressure-ridge','simple','height','width','dip',
    'fault','cohesion','dem']);
  function termButton(key, text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'explain';
    button.dataset.term = key;
    button.textContent = text;
    return button;
  }
  const headerLink = document.createElement('a');
  headerLink.href = glossary;
  headerLink.target = '_blank';
  headerLink.rel = 'noopener';
  headerLink.id = 'course-glossary';
  headerLink.textContent = 'Glossary ↗';
  document.getElementById('larger').before(headerLink);

  // Terms in movie pixels, diagram labels and answer buttons are also available here.
  const index = document.createElement('details');
  index.id = 'course-terms';
  index.innerHTML = '<summary>Course terms</summary><div></div>';
  for (const [name, group] of Object.entries(topics)) {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = name;
    section.append(title);
    for (const [key,[label]] of Object.entries(group)) section.append(termButton(key,label));
    index.lastElementChild.append(section);
  }
  const help = document.createElement('div');
  help.className = 'word-guide';
  help.innerHTML = '<span>Tap a dotted word like <button type="button" class="explain" data-term="fault">fault</button> for a quick explanation.</span>';
  help.append(index);
  (main.querySelector('#intro-map') || main.querySelector('h1 + p')).after(help);

  const card = document.createElement('div');
  card.id = 'term-card';
  card.hidden = true;
  card.setAttribute('role','dialog');
  card.setAttribute('aria-labelledby','term-heading');
  card.setAttribute('aria-describedby','term-meaning');
  card.innerHTML = '<strong id="term-heading"></strong><p id="term-meaning"></p>' +
    '<a target="_blank" rel="noopener"></a><button type="button" aria-label="Close explanation">×</button>';
  document.body.append(card);
  const heading = card.querySelector('strong');
  const meaning = card.querySelector('p');
  const link = card.querySelector('a');
  const dismiss = card.querySelector('button');
  let source, shown, pinned = false, timer, ignoreFocus = false;
  function close(restoreFocus = false) {
    clearTimeout(timer);
    const previous = source;
    source = null;
    pinned = false;
    card.hidden = true;
    if (!previous) return;
    previous.removeAttribute('aria-describedby');
    previous.setAttribute('aria-expanded','false');
    if (restoreFocus && previous.isConnected) {
      ignoreFocus = true;
      previous.focus({preventScroll:true});
      ignoreFocus = false;
    }
  }
  function position() {
    const rect = source.getBoundingClientRect();
    const {clientWidth:w, clientHeight:h} = document.documentElement;
    // Leave the word visible. On short screens the definition scrolls in its own box.
    const below = h-rect.bottom-18;
    const above = rect.top-18;
    card.style.removeProperty('max-height');
    const useBelow = card.offsetHeight <= below || below >= above;
    card.style.maxHeight = Math.max(0, useBelow ? below : above)+'px';
    card.style.top = (useBelow ? rect.bottom+8 : rect.top-card.offsetHeight-8)+'px';
    card.style.left = Math.max(10,Math.min(rect.left,w-card.offsetWidth-10))+'px';
  }
  function open(button, pin = false) {
    clearTimeout(timer);
    if (button === source) {
      pinned ||= pin;
      return;
    }
    if (pinned && !pin) return;
    close();
    source = button;
    pinned = pin;
    card.scrollTop = 0;
    shown = button.dataset.term;
    const [title, fragment, text] = entries[shown];
    heading.textContent = title;
    meaning.textContent = text;
    link.href = glossary+'#'+fragment;
    link.textContent = (!direct.has(shown) && related[fragment]
      ? 'Glossary · '+related[fragment] : 'View glossary entry')+' ↗';
    card.hidden = false;
    card.scrollTop = 0;
    source.setAttribute('aria-expanded','true');
    source.setAttribute('aria-describedby',meaning.id);
    position();
  }
  function leave() {
    clearTimeout(timer);
    if (!pinned) timer = setTimeout(() => {
      if (!card.contains(document.activeElement) && !source?.matches(':focus-visible')) close();
    },280);
  }
  const trigger = node => node.closest('button.explain[data-term]');
  document.addEventListener('pointerover',event => {
    if (event.pointerType !== 'mouse') return;
    const button = trigger(event.target);
    if (button && !card.contains(document.activeElement)) open(button);
  });
  document.addEventListener('pointerout',event => {
    if (source && event.pointerType === 'mouse' && trigger(event.target) === source) leave();
  });
  card.onpointerenter = () => clearTimeout(timer);
  card.onpointerleave = leave;
  dismiss.onclick = () => close(true);
  document.addEventListener('click',event => {
    if (card.contains(event.target)) return;
    const button = trigger(event.target);
    if (!button || (button === source && pinned)) close();
    else open(button,true);
  });
  document.addEventListener('focusin',event => {
    if (ignoreFocus || card.contains(event.target)) return;
    const button = trigger(event.target);
    if (source && source !== button) close();
    if (button && button.matches(':focus-visible')) {
      // Wait for the browser to scroll the newly focused word into view.
      requestAnimationFrame(() => {
        if (document.activeElement === button && !source) open(button);
      });
    }
  });
  document.addEventListener('keydown',event => {
    if (!source) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close(card.contains(document.activeElement));
    } else if (event.key === 'Tab') {
      if (event.target === source && pinned && !event.shiftKey) {
        event.preventDefault();
        link.focus();
      } else if (event.target === link && event.shiftKey) {
        event.preventDefault();
        close(true);
      } else if (event.target === dismiss && !event.shiftKey) {
        // Restore the inline tab order. The browser advances from the word.
        close(true);
      } else if (event.target === source) close();
    }
  });
  window.addEventListener('resize',() => close());
  document.addEventListener('scroll',event => {
    if (source && !card.contains(event.target)) close();
  },true);

  // Longer phrases win over their parts (e.g. Pressure Ridge Collapse before Ridge).
  const words = new Map();
  for (const [key, entry] of Object.entries(entries)) {
    for (const word of entry[3].split('|')) if (word) words.set(word.toLowerCase(),key);
  }
  const phrases = [...words.keys()].sort((a,b) => b.length-a.length).join('|').replaceAll(' ','\\s+');
  const pattern = new RegExp('\\b(?:'+phrases+')\\b','gi');
  const skip = 'a,button,summary,label,svg,canvas,video,output,select,textarea,code,script,style,' +
    'noscript,nav,footer,.citation,.sr,[aria-hidden="true"],[role="img"],.word-guide,#records tbody,' +
    '#time,#angle-trials,#case-source,#trial';
  function annotate(node) {
    const parent = node.parentElement;
    if (!parent || !/[a-z]/i.test(node.data) || parent.closest(skip)) return;
    const text = node.data;
    const matches = text.matchAll(pattern);
    const used = new Set();
    let start = 0;
    const parts = [];
    for (const {0:label,index} of matches) {
      const word = label.toLowerCase().replace(/\s+/g,' ');
      if (used.has(word)) continue;
      // Avoid verbs in "playback runs", "measurement runs" and "surface slopes".
      if (word === 'runs' && !/both runs/i.test(text)) continue;
      if (word === 'slopes' && /surface $/i.test(text.slice(0,index))) continue;
      if (word === 'simple' && label !== 'Simple') continue;
      used.add(word);
      const button = termButton(words.get(word),label);
      prepare(button);
      const end = index + label.length;
      const tail = text.slice(end).match(/^(?:’s)?[.,?!”)]*/)[0];
      const prefix = text.slice(start,index);
      const quote = prefix.endsWith('“') ? '“' : '';
      // An inline button is a single box. Keep a closing comma or quote with it.
      if ((tail || quote) && parent.closest('p,h1,h2,h3')) {
        const phrase = document.createElement('span');
        phrase.className = 'term-phrase';
        phrase.append(quote,button,tail);
        parts.push(prefix.slice(0,prefix.length-quote.length),phrase);
        start = end+tail.length;
      } else {
        parts.push(prefix,button);
        start = end;
      }
    }
    if (parts.length) node.replaceWith(...parts,text.slice(start));
  }
  function prepare(button) {
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-controls',card.id);
    button.setAttribute('aria-expanded',String(source === button));
  }
  function enhance(root) {
    if (!root.isConnected) return;
    if (root.nodeType === Node.TEXT_NODE) return annotate(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches('button.explain[data-term]')) prepare(root);
    if (root.closest(skip)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
        if (node.matches('button.explain[data-term]')) prepare(node);
        return node.matches(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(annotate);
  }
  const observer = new MutationObserver(records => {
    // Ignore the text replacements made by this pass.
    observer.disconnect();
    if (source && (!source.isConnected || source.dataset.term !== shown || source.closest('[hidden]'))) close();
    for (const change of records) {
      if (change.type === 'attributes') {
        if (change.attributeName === 'data-term') prepare(change.target);
      } else {
        for (const node of change.addedNodes) enhance(node);
      }
    }
    watch();
  });
  function watch() {
    observer.observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:['data-term','hidden']});
  }
  help.querySelectorAll('button').forEach(prepare);
  enhance(main);
  watch();
})();

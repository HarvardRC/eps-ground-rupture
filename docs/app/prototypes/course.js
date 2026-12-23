// Shared course navigation. Old links to either movie lesson keep their own fragments.
(() => {
  'use strict';
  const current = Number(document.body.dataset.lesson);
  const lessons = [
    ['scarp-shapes.html','Reading the surface','Find a ramp, a ridge and a step in a side view of the ground.'],
    ['designsafe.html','Beneath a ridge','Follow one bend from the sediment layers down to the grains and their bonds.'],
    ['lesson-3.html','Fault angle','Tilt a fault and see where the same amount of slip takes the rock.'],
    ['lesson-4.html','Sediment strength','Pull two grains apart and compare weak and strong layers.'],
    ['lesson-5.html','When slopes collapse','Find out what a collapse label tells you. Does the measured height have to drop?'],
    ['lesson-6.html','Measuring a scarp','Practice on a pressure ridge. Use the grid to measure its height, width and the angle of its face.'],
    ['lesson-7.html','Comparing experiments','Test a claim about steep faults against the results of thousands of simulations.'],
    ['lesson-8.html','The mystery shape','Read an unfamiliar profile and use the measurements to explain your answer.']
  ];
  const body = document.body;
  const main = document.querySelector('main');
  main.id ||= 'lesson-content';
  main.tabIndex = -1;
  const notice = document.createElement('div');
  notice.className = 'course-review';
  notice.innerHTML = `<strong>Prototype under review</strong>
    <a href="https://harvardrc.github.io/eps-ground-rupture/explore/#gre-explore-disclaimer">Full disclaimer</a>
    <a href="https://doi.org/10.1177/87552930251346434">Study by Chiama et al. (2025)</a>`;
  main.prepend(notice);
  const header = document.querySelector('header .wrap');
  header.querySelector('.brand').innerHTML = '<a href="course.html"><i aria-hidden="true"></i>Ground Rupture Explorer</a>';
  const toggle = document.createElement('button');
  toggle.id = 'course-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-controls','course-list');
  toggle.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 5H22 M2 12H22 M2 19H22"/></svg>Lessons';
  header.prepend(toggle);
  const skip = document.createElement('a');
  skip.className = 'course-skip';
  skip.href = '#' + main.id;
  skip.textContent = 'Skip to content';
  body.prepend(skip);

  let layout = document.querySelector('.course-layout');
  if (!layout) {
    layout = document.createElement('div');
    layout.className = 'course-layout';
    main.before(layout);
    layout.append(main);
  }
  const aside = document.createElement('aside');
  aside.id = 'course-list';
  aside.innerHTML = `<nav aria-label="Course index">
    <a href="course.html" class="course-home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21"/></svg>Course overview</a>
    <ol>${lessons.map(([url,title],i) =>
      `<li><a href="${url}" aria-label="Lesson ${i+1} · ${title}"><span aria-hidden="true">${i+1}</span>${title}</a></li>`).join('')}</ol>
    </nav>`;
  layout.prepend(aside);
  const active = aside.querySelectorAll('a')[current];
  active.setAttribute('aria-current','page');
  const wide = matchMedia('(min-width:1220px)');
  function openList(show) {
    aside.hidden = !show;
    body.classList.toggle('course-open',show);
    toggle.setAttribute('aria-expanded',String(show));
  }
  openList(wide.matches);
  wide.addEventListener('change',() => openList(wide.matches));
  toggle.onclick = () => {
    openList(aside.hidden);
    if (!aside.hidden) aside.querySelector('a').focus({preventScroll:true});
  };
  function closeList() {
    openList(false);
    toggle.focus();
  }
  document.addEventListener('keydown',event => {
    if (event.key === 'Escape' && !aside.hidden && (aside.contains(document.activeElement) || document.activeElement === toggle)) closeList();
  });

  if (body.classList.contains('lesson')) {
    const larger = document.getElementById('larger');
    larger.onclick = () => {
      const large = document.documentElement.classList.toggle('large');
      larger.setAttribute('aria-pressed',String(large));
      larger.textContent = large ? 'A− Standard text' : 'A+ Larger text';
    };
    for (const quiz of main.querySelectorAll('.quiz')) {
      const label = document.createElement('div');
      label.className = 'course-q';
      label.innerHTML = '<span aria-hidden="true">?</span>Test your knowledge';
      quiz.prepend(label);
      const choices = quiz.querySelectorAll('button[data-feedback]');
      if (!choices.length) continue;
      const feedback = document.createElement('p');
      feedback.className = 'feedback';
      feedback.setAttribute('role','status');
      feedback.setAttribute('aria-atomic','true');
      quiz.append(feedback);
      for (const choice of choices) choice.onclick = () => {
        for (const answer of choices) answer.setAttribute('aria-pressed',String(choice === answer));
        const verdict = document.createElement('strong');
        verdict.textContent = choice.hasAttribute('data-correct') ? 'Yes. ' : 'Try again. ';
        feedback.replaceChildren(verdict,choice.dataset.feedback);
      };
    }
  }
  if (!current) {
    const directory = document.getElementById('directory');
    directory.innerHTML = lessons.map(([url,title,goal],i) =>
      `<li><a href="${url}"><span class="number">${i+1}</span><span><strong>${title}</strong>${goal}</span><span aria-hidden="true">→</span></a></li>`).join('');
    return;
  }
  let footer = main.querySelector('footer');
  if (!footer) {
    footer = document.createElement('footer');
    footer.innerHTML = `<details><summary>About the experiments and drawings</summary>
      <p>Original teaching illustrations accompany the simulation results. The drawings simplify the ground between measured points. The experiments describe possible behavior and cannot predict what will happen at a particular site.</p>
      <p>Contains information from the <a href="https://doi.org/10.17603/ds2-xpq0-gw80">Homogeneous</a> and
      <a href="https://doi.org/10.17603/ds2-gfsj-pp60">Heterogeneous</a> 2D DEM Experiments
      (Chiama, Bednarz, Moss, Plesch and Shaw 2024a, 2024b, DesignSafe-CI), which is made available here under the
      <a href="https://opendatacommons.org/licenses/by/1-0/">Open Data Commons Attribution License (ODC-By 1.0)</a>.
      <a href="https://harvardrc.github.io/eps-ground-rupture/glossary/">Study glossary</a>.</p></details>`;
    main.append(footer);
  }
  const pager = document.createElement('nav');
  pager.className = 'course-pager';
  pager.setAttribute('aria-label','Previous and next lessons');
  for (const step of [-1,1]) {
    const n = current+step;
    const entry = lessons[n-1];
    const [href,title] = entry || ['course.html','Course overview'];
    const caption = entry ? 'Lesson '+n : 'All lessons';
    pager.insertAdjacentHTML('beforeend',`<a href="${href}"><span>${step < 0 ? '← '+caption : caption+' →'}</span>${title}</a>`);
  }
  footer.before(pager);
})();

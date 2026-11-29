const data = window.PORTFOLIO_DATA;

document.title = data.name + ' | Portfolio';
document.getElementById('brand').textContent = data.name;
document.getElementById('name').textContent = data.name;
document.getElementById('bio').textContent = data.heroBio;
document.getElementById('about-text').textContent = data.about;
document.getElementById('email').href = 'mailto:' + data.email;
document.getElementById('copyright').textContent = '© ' + data.name;

function setLink(id, url) {
  if (!url) return;
  const link = document.getElementById(id);
  link.href = url;
  link.hidden = false;
}

if (data.github !== 'https://github.com') setLink('github', data.github);
if (data.itch !== 'https://itch.io') setLink('itch', data.itch);
setLink('professional-cv', data.professionalCv);
setLink('academic-cv', data.academicCv);
document.getElementById('cv-status').hidden = Boolean(data.professionalCv || data.academicCv);

if (data.featuredImage) {
  const artwork = document.querySelector('.hero-art img');
  const caption = document.querySelector('.hero-art figcaption');
  artwork.src = data.featuredImage;
  artwork.alt = data.featuredImageAlt || '';
  caption.textContent = data.featuredImageCaption || '';
  caption.hidden = !data.featuredImageCaption;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const list = document.getElementById('project-grid');
const status = document.getElementById('project-status');
const filters = document.querySelectorAll('.filter');

function reveal(element, duration = .32, distance = 8) {
  if (reducedMotion.matches) return;

  const keyframes = {
    opacity: [.35, 1],
    transform: ['translateY(' + distance + 'px)', 'translateY(0)']
  };
  if (window.Motion?.animate) {
    window.Motion.animate(element, keyframes, { duration, ease: 'easeOut' });
  } else {
    element.animate?.(keyframes, { duration: duration * 1000, easing: 'ease-out' });
  }
}

function enableGalleryAutoplay(gallery, viewport, advance) {
  let visible = false;
  let hovering = false;
  let timer;

  function restart() {
    clearTimeout(timer);
    const keyboardFocus = gallery.querySelector(':focus-visible');
    if (!reducedMotion.matches && visible && !hovering && !keyboardFocus && !document.hidden) {
      timer = setTimeout(advance, 2500);
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .5;
    restart();
  }, { threshold: .5 });
  observer.observe(viewport);

  gallery.addEventListener('focusin', restart);
  gallery.addEventListener('focusout', () => queueMicrotask(restart));
  viewport.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    restart();
  });
  viewport.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    restart();
  });
  reducedMotion.addEventListener('change', restart);
  document.addEventListener('visibilitychange', restart);
  return restart;
}

function createGallery(project, images) {
  const gallery = document.createElement('div');
  gallery.className = 'project-gallery';

  const viewport = gallery.appendChild(document.createElement('div'));
  viewport.className = 'gallery-viewport';
  const slides = images.map(({ src, alt, caption }, index) => {
    const slide = viewport.appendChild(document.createElement('figure'));
    slide.hidden = index !== 0;

    const image = slide.appendChild(document.createElement('img'));
    image.src = src;
    image.alt = alt || '';
    image.loading = 'lazy';
    image.draggable = false;

    if (caption) {
      const text = slide.appendChild(document.createElement('figcaption'));
      text.className = 'sr-only';
      text.textContent = caption;
    }
    return slide;
  });

  if (slides.length === 1) return gallery;

  gallery.setAttribute('role', 'group');
  gallery.setAttribute('aria-roledescription', 'carousel');
  gallery.setAttribute('aria-label', project.title + ' images');
  viewport.insertAdjacentHTML('beforeend', `
    <button type="button" class="gallery-arrow" data-step="-1" aria-label="Previous image"></button>
    <button type="button" class="gallery-arrow" data-step="1" aria-label="Next image"></button>
    <span class="gallery-position sr-only" aria-live="polite" aria-atomic="true"></span>
  `);

  const position = gallery.querySelector('.gallery-position');
  let active = 0;
  let gesture;
  let finishTransition;

  function announcePosition() {
    position.textContent = `Image ${active + 1} of ${slides.length}`;
  }

  function move(step, automatic = false) {
    finishTransition?.();
    const outgoing = slides[active];
    active = (active + step + slides.length) % slides.length;
    const incoming = slides[active];
    incoming.hidden = false;

    if (reducedMotion.matches || !incoming.animate) {
      outgoing.hidden = true;
    } else {
      outgoing.classList.add('gallery-slide-outgoing');
      outgoing.setAttribute('aria-hidden', 'true');

      const offset = step * 100;
      const timing = { duration: 380, easing: 'cubic-bezier(.22,.7,.32,1)', fill: 'both' };
      const exit = outgoing.animate({ transform: ['translateX(0)', `translateX(${-offset}%)`] }, timing);
      const enter = incoming.animate({ transform: [`translateX(${offset}%)`, 'translateX(0)'] }, timing);

      finishTransition = () => {
        outgoing.hidden = true;
        outgoing.classList.remove('gallery-slide-outgoing');
        outgoing.removeAttribute('aria-hidden');
        enter.onfinish = null;
        exit.cancel();
        enter.cancel();
        finishTransition = undefined;
      };
      enter.onfinish = finishTransition;
    }

    position.setAttribute('aria-live', automatic ? 'off' : 'polite');
    announcePosition();
    restartRotation();
  }

  const restartRotation = project.kind === 'game'
    ? enableGalleryAutoplay(gallery, viewport, () => move(1, true))
    : () => {};

  announcePosition();
  gallery.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => move(Number(button.dataset.step)));
  });
  gallery.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('button')) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  viewport.addEventListener('pointercancel', (event) => {
    if (gesture?.id === event.pointerId) gesture = undefined;
  });
  viewport.addEventListener('pointerup', (event) => {
    if (gesture?.id !== event.pointerId) return;
    const x = event.clientX - gesture.x;
    const y = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  });

  return gallery;
}

function createAudioPlayer(src, label) {
  const audio = document.createElement('audio');
  audio.className = 'project-media';
  audio.controls = true;
  audio.preload = 'none';
  audio.src = src;
  audio.setAttribute('aria-label', label);
  return audio;
}

function createAudioGroups(project) {
  const groups = document.createElement('div');
  groups.className = 'project-audio-groups';

  for (const category of ['sfx', 'bgm']) {
    const tracks = project.audioTracks?.[category]?.filter(({ src }) => src);
    if (!tracks?.length) continue;

    const label = category.toUpperCase();
    const panel = groups.appendChild(document.createElement('div'));
    panel.className = 'audio-panel';
    panel.appendChild(document.createElement('h3')).textContent = label;

    for (const { src, title } of tracks) {
      const track = panel.appendChild(document.createElement('div'));
      track.className = 'audio-track';
      if (title) track.appendChild(document.createElement('p')).textContent = title;
      track.append(createAudioPlayer(src, `${title || project.title} (${label})`));
    }
  }

  return groups.childElementCount ? groups : null;
}

function pauseProjectAudio(project) {
  project.querySelectorAll('audio').forEach((audio) => audio.pause());
}

function createProject(project, example = false) {
  const details = document.createElement('details');
  details.className = 'project';
  details.dataset.kind = project.kind;
  details.innerHTML = `
    <summary>
      <span>
        <span class="project-title"></span>
        <span class="project-category"></span>
      </span>
      <span class="project-example" hidden></span>
      <span class="disclosure-icon" aria-hidden="true">+</span>
    </summary>
    <div class="project-body"></div>
  `;
  details.querySelector('.project-title').textContent = project.title;
  details.querySelector('.project-category').textContent = project.category;
  details.querySelector('.project-example').hidden = !example;

  const body = details.querySelector('.project-body');
  const images = (project.gallery || []).filter(({ src }) => src);
  if (!images.length && project.image) {
    images.push({ src: project.image, alt: project.imageAlt });
  }

  let copy = body;
  if (project.kind === 'game' && images.length) {
    body.classList.add('project-body-with-gallery');
    copy = body.appendChild(document.createElement('div'));
    copy.className = 'project-copy';
  }

  const summary = copy.appendChild(document.createElement('p'));
  summary.textContent = project.summary;
  if (images.length) body.append(createGallery(project, images));

  const facts = document.createElement('dl');
  const roleLabel = example ? 'Example role' : 'My role';
  for (const [label, value] of [[roleLabel, project.role], ['Context', project.context]]) {
    if (!value) continue;
    const fact = facts.appendChild(document.createElement('div'));
    fact.appendChild(document.createElement('dt')).textContent = label;
    fact.appendChild(document.createElement('dd')).textContent = value;
  }
  if (facts.childElementCount) copy.append(facts);

  const audioGroups = createAudioGroups(project);
  if (audioGroups) {
    copy.append(audioGroups);
  } else if (project.audio) {
    copy.append(createAudioPlayer(project.audio, project.title + ' audio'));
  }

  const tags = document.createElement('p');
  tags.className = 'chips';
  for (const tag of project.tags || []) {
    const chip = tags.appendChild(document.createElement('span'));
    chip.className = 'chip';
    chip.textContent = tag;
  }
  if (tags.childElementCount) copy.append(tags);

  if (project.url) {
    const link = copy.appendChild(document.createElement('a'));
    link.className = 'link';
    link.href = project.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'View project';
  }

  details.addEventListener('toggle', () => {
    if (details.open && !details.hidden) {
      reveal(body);
    } else {
      pauseProjectAudio(body);
    }
  });

  return details;
}

const projects = data.projects.filter(({ title }) => title?.trim() && !title.trim().startsWith('['));
list.append(...projects.map((project) => createProject(project)));
for (const example of data.examples) {
  if (!projects.some(({ kind }) => kind === example.kind)) {
    const project = list.appendChild(createProject(example, true));
    project.open = Boolean(example.gallery?.length);
  }
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const kind = button.dataset.filter;
    let visible = 0;

    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }

    for (const project of list.children) {
      const matches = kind === 'all' || project.dataset.kind === kind;
      project.hidden = !matches;
      if (matches) {
        visible += 1;
        reveal(project);
      } else {
        pauseProjectAudio(project);
      }
    }

    status.textContent = visible === 1 ? '1 project shown' : visible + ' projects shown';
  });
});

function openLinkedSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section?.matches('details.profile-details')) section.open = true;
}

window.addEventListener('hashchange', openLinkedSection);
openLinkedSection();
reveal(document.querySelector('.hero-art'), .65, 12);

// Case study gallery: reads media.json next to the project page.
// Groups with no files stay hidden, so the page never shows an empty frame.
(async () => {
  const root = document.getElementById('gallery');
  if (!root) return;
  let media;
  try {
    const reply = await fetch('/images/projects/' + root.dataset.project + '/media.json');
    if (!reply.ok) return;
    media = await reply.json();
  } catch { return; }
  const base = '/images/projects/' + root.dataset.project + '/';
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  // One shared zoom window
  const zoom = make('dialog', 'zoom');
  const zoomImage = make('img');
  const zoomText = make('p');
  const closeButton = make('button', 'btn', 'Close');
  closeButton.type = 'button';
  closeButton.addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', event => { if (event.target === zoom) zoom.close(); });
  zoom.append(zoomImage, zoomText, closeButton);
  document.body.append(zoom);

  const caption = item => {
    const element = make('figcaption');
    element.append(make('b', '', item.title));
    if (item.why) element.append(make('span', '', item.why));
    return element;
  };

  // Image that opens larger on click
  const picture = item => {
    const figure = make('figure', 'shot');
    const button = make('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Enlarge: ' + item.title);
    const image = make('img');
    image.src = base + item.file;
    image.alt = item.alt || item.title;
    image.loading = 'lazy';
    button.append(image);
    button.addEventListener('click', () => {
      zoomImage.src = image.src;
      zoomImage.alt = image.alt;
      zoomText.textContent = item.title;
      zoom.showModal();
    });
    figure.append(button, caption(item));
    return figure;
  };

  // SketchUp view and render from the same camera, wiped by a slider
  const compare = item => {
    const figure = make('figure', 'compare');
    const stage = make('div', 'stage');
    const before = make('img');
    const after = make('img', 'after');
    before.src = base + item.before;
    before.alt = item.title + ', SketchUp model';
    after.src = base + item.after;
    after.alt = item.title + ', final render';
    const range = make('input');
    range.type = 'range';
    range.value = 50;
    range.setAttribute('aria-label', 'Model to render: ' + item.title);
    range.addEventListener('input', () => stage.style.setProperty('--cut', range.value + '%'));
    stage.append(before, after);
    figure.append(stage, range, caption(item));
    return figure;
  };

  const groups = [
    ['drawings', 'Plans and elevations', picture],
    ['compare', 'Model to render', compare],
    ['renders', '3D views and renders', picture],
    ['moodboard', 'Mood board', picture],
    ['boq', 'Bill of quantities', picture]
  ];
  for (const [key, title, build] of groups) {
    const items = media[key] || [];
    if (!items.length) continue;
    const section = make('section', 'group');
    const list = make('div', 'shots');
    section.append(make('h2', '', title), list);
    items.forEach(item => list.append(build(item)));
    root.append(section);
    root.hidden = false;
  }
})();

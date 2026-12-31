---
---

const icon = (name, modifier = '') => `<svg class="icon ${modifier}"><use href="{{ "/assets/icons.svg" | relative_url | cache_bust }}#${name}"></use></svg>`;

// The commands alone, without the prompts, the comments and the output
const commands = terminal => {
  const code = terminal.querySelector('code').cloneNode(true);
  code.querySelectorAll('.gp, .gp + .w, .c, .go').forEach(element => element.remove());
  return code.textContent
    .split('\n')
    .map(line => line.trimEnd())
    .filter(line => line !== '')
    .join('\n');
};

document.querySelectorAll('.language-console').forEach(terminal => {
  const button = document.createElement('button');
  button.className = 'copy';
  button.title = 'Copy';
  button.innerHTML = icon('copy');
  button.onclick = async () => {
    await navigator.clipboard.writeText(commands(terminal));
    button.innerHTML = icon('check');
    setTimeout(() => button.innerHTML = icon('copy'), 1500);
  };
  terminal.append(button);
});

document.querySelectorAll('pre').forEach(pre => {
  pre.dataset.lineNumbers = pre.textContent
    .trimEnd()
    .split('\n')
    .map((_, index) => index + 1)
    .join('\n');
});

document.querySelectorAll('.language-tree .nn').forEach(folder => folder.insertAdjacentHTML('afterbegin', icon('folder')));
document.querySelectorAll('.language-tree .ni').forEach(file => file.insertAdjacentHTML('afterbegin', icon('file')));

document.querySelectorAll('.page-content a[href^="http"]').forEach(link => {
  if (link.hostname === 'cuis.st') return;
  link.target = '_blank';
  link.rel = 'noopener';
  if (!link.classList.contains('video')) link.insertAdjacentHTML('beforeend', icon('external-link', 'trailing'));
});

const localTime = (date, options) => date.toLocaleString(document.documentElement.lang, { ...options, hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });

document.querySelectorAll('time.local').forEach(time => {
  time.textContent = localTime(new Date(time.dateTime), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
});

const meetingStart = (now, month, time) => {
  const [hours, minutes] = time.split(':');
  const date = new Date(Date.UTC(now.getUTCFullYear(), month, 1, hours, minutes));
  date.setUTCDate(8 + (1 - date.getUTCDay() + 7) % 7);
  return date;
};

document.querySelectorAll('.meeting-banner').forEach(banner => {
  const now = new Date();
  const start = meetingStart(now, now.getUTCMonth(), banner.dataset.start);
  const end = new Date(start.getTime() + banner.dataset.minutes * 60 * 1000);
  banner.hidden = now < start || now >= end;
});

document.querySelectorAll('time.meeting').forEach(time => {
  const now = new Date();
  let next = meetingStart(now, now.getUTCMonth(), time.dateTime);
  if (next < now) next = meetingStart(now, now.getUTCMonth() + 1, time.dateTime);

  time.dateTime = next.toISOString();
  time.textContent = localTime(next);
  if (next.getDay() !== next.getUTCDay()) time.textContent += ` (${next.toLocaleDateString(document.documentElement.lang, { weekday: 'long' })})`;
});

document.querySelectorAll('.slideshow').forEach(slideshow => {
  const track = slideshow.querySelector('.slides');
  const slides = [...track.children];
  if (slides.length < 2) return;

  const button = (className, label, content = '') => {
    const button = document.createElement('button');
    button.className = className;
    button.setAttribute('aria-label', label);
    button.innerHTML = content;
    return button;
  };
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = index => track.scrollTo({ left: index * track.clientWidth });

  const previous = button('step', 'Previous screenshot', icon('chevron-left'));
  const next = button('step', 'Next screenshot', icon('chevron-right'));
  const dots = slides.map((_, index) => button('dot', `Screenshot ${index + 1}`));
  previous.onclick = () => show(current() - 1);
  next.onclick = () => show(current() + 1);
  dots.forEach((dot, index) => dot.onclick = () => show(index));

  const update = () => {
    const index = current();
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index));
  };
  track.addEventListener('scroll', update, { passive: true });
  update();

  const controls = document.createElement('div');
  controls.className = 'slide-controls';
  controls.append(previous, ...dots, next);
  slideshow.prepend(controls);
  slideshow.classList.add('enhanced');
});

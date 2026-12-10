document.querySelectorAll('.commerce-play').forEach(button => {
  button.addEventListener('click', () => {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = button.querySelector('img').src;
    video.src = button.dataset.video;
    video.setAttribute('aria-label', button.getAttribute('aria-label'));
    video.addEventListener('play', () => {
      document.querySelectorAll('.commerce-item video').forEach(other => {
        if(other !== video) other.pause();
      });
    });
    video.addEventListener('error', () => {
      const message = document.createElement('p');
      message.className = 'commerce-error';
      message.textContent = '영상을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.';
      video.replaceWith(message);
    }, {once:true});
    button.replaceWith(video);
    video.focus();
    video.play().catch(() => { /* Native controls allow retrying playback. */ });
  });
});

const commerceFilters = document.querySelectorAll('.commerce-filter');
const commerceItems = document.querySelectorAll('.commerce-grid .commerce-item');
const commerceGrid = document.querySelector('.commerce-grid');
const commerceEmpty = document.querySelector('.commerce-empty');
commerceFilters.forEach(filter => filter.addEventListener('click', () => {
  const category = filter.dataset.category;
  commerceFilters.forEach(button => {
    const selected = button === filter;
    button.classList.toggle('on', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  let visible = 0;
  commerceItems.forEach(item => {
    const matches = category === 'all' || (item.dataset.category || '').split(/\s+/).includes(category);
    item.hidden = !matches;
    if (matches) visible += 1;
    else item.querySelector('video')?.pause();
  });
  commerceGrid.hidden = visible === 0;
  commerceEmpty.hidden = visible !== 0;
}));

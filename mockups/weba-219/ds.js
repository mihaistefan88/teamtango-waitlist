// Round-2 mockup behaviour: the app's header card flattens after 8px of scroll, and
// [data-tabs] groups switch [data-panel] siblings the way TabNavigation does.
(() => {
  const bar = document.querySelector('.topbar');
  if (bar) {
    const onScroll = () => bar.classList.toggle('flat', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const scope = document.getElementById(group.dataset.tabs);
    group.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        group.querySelectorAll('.tab').forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', on);
          const icon = t.querySelector('i');
          if (icon) { icon.classList.toggle('fa-light', !on); icon.classList.toggle('fa-duotone', on); icon.classList.toggle('fa-solid', on); }
        });
        scope.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.for; });
      });
    });
  });
})();

/* ============================================================
   聆听 · 门户页（首页）交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
   ============================================================ */

/* ---------- 板块浮现动画 ---------- */
/*
  首次滚动进入视口时触发。IntersectionObserver 在不支持时直接全部显示，
  保证内容不会因为动画失效而不可见。
*/
const revealBlocks = document.querySelectorAll('.reveal');

if (revealBlocks.length) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealBlocks.forEach(el => io.observe(el));
  } else {
    revealBlocks.forEach(el => el.classList.add('visible'));
  }
}

/* ---------- 移动端提示弹窗 ---------- */
/*
  仅在手机浏览器（宽度 ≤ 640px）首次打开时弹出。
  提示性质，不使用警示性（如红色）配色。
*/
const HINT_KEY = 'music-share:device-hint-dismissed';
const hint = document.getElementById('deviceHint');
const hintClose = document.getElementById('hintClose');

function isMobileViewport(){
  return window.matchMedia('(max-width: 640px)').matches;
}

if (hint && hintClose) {
  let dismissed = false;
  try { dismissed = localStorage.getItem(HINT_KEY) === '1'; } catch (err) {}

  function openHint(){
    hint.hidden = false;
    requestAnimationFrame(() => hint.classList.add('open'));
    hintClose.focus();
  }

  function closeHint(){
    hint.classList.remove('open');
    setTimeout(() => { hint.hidden = true; }, 220);
    try { localStorage.setItem(HINT_KEY, '1'); } catch (err) {}
  }

  if (!dismissed && isMobileViewport()) {
    openHint();
  }

  hintClose.addEventListener('click', closeHint);

  /* 点击遮罩区域也可关闭 */
  hint.addEventListener('click', e => {
    if (e.target === hint) closeHint();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !hint.hidden) closeHint();
  });
}

/* ============================================================
   聆听 · 目录页交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
   ============================================================ */

/*
  目录页的层级展开用原生 <details>/<summary> 实现，
  这里只做两件事：
  1. 「加载更多」：条目过多的分组按需增量追加（不做分页）。
  2. 记住用户展开过的分组，刷新后保持展开状态。
*/

const PAGE_SIZE = 10;

/* ---------- 加载更多 ---------- */
/*
  构建时条目超过 PAGE_SIZE 条，分组只渲染前 PAGE_SIZE 条，
  其余条目放在紧随其后的 <template class="dir-more-data"> 里。
  点击按钮时从 template 的 content 取下一批追加到对应列表；
  template 内还有剩余则继续保留，取完则移除 template。
*/
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-more]');
  if (!btn) return;

  const item = btn.closest('.dir-item');
  const list = item ? item.parentElement : null;
  if (!list) return;

  const tpl = list.nextElementSibling;
  if (!tpl || !tpl.classList.contains('dir-more-data')) {
    btn.disabled = true;
    btn.textContent = '没有更多了';
    return;
  }

  /* template.content 是惰性解析的 DocumentFragment，直接取其中的节点 */
  const pending = [...tpl.content.children];
  const batch = pending.slice(0, PAGE_SIZE);
  const rest = pending.slice(PAGE_SIZE);

  batch.forEach(node => list.insertBefore(node, item));

  if (rest.length) {
    rest.forEach(node => tpl.content.appendChild(node));
    btn.textContent = `加载更多（剩余 ${rest.length} 条）`;
  } else {
    tpl.remove();
    btn.disabled = true;
    btn.textContent = '没有更多了';
  }
});

/* ---------- 记住展开状态 ---------- */
const groups = [...document.querySelectorAll('.dir-group')];

if (groups.length) {
  const KEY = 'music-share:directory-open-groups';
  let opened = [];
  try {
    opened = JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch (err) {
    opened = [];
  }

  groups.forEach((group, i) => {
    const id = group.id || ('dirGroup' + i);
    group.id = id;
    if (opened.includes(id)) group.open = true;

    group.addEventListener('toggle', () => {
      let ids = [];
      try {
        ids = JSON.parse(localStorage.getItem(KEY) || '[]');
      } catch (err) {
        ids = [];
      }
      const set = new Set(ids);
      if (group.open) set.add(id);
      else set.delete(id);
      try {
        localStorage.setItem(KEY, JSON.stringify([...set]));
      } catch (err) {}
    });
  });
}

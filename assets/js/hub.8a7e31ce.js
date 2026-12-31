/* ============================================================
   聆听 · 广场页交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
        assets/js/collection.js（曲目卡片选中与跳转）
   ============================================================ */

/* ---------- 搜索过滤 ---------- */
/*
  搜索栏按曲名、创作者名、标签过滤，纯前端实现。
  每行的 data-search 属性在构建时写好了这三项的小写拼接，
  这里只做子串匹配，不区分大小写。
*/
const searchInput = document.getElementById('hubSearch');
const hubList = document.getElementById('hubList');
const hubCount = document.getElementById('hubCount');
const hubEmpty = document.getElementById('hubEmpty');

if (searchInput && hubList) {
  const rows = [...hubList.querySelectorAll('.col-item')];
  const total = rows.length;

  function applyFilter() {
    const keyword = searchInput.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach(row => {
      const haystack = row.getAttribute('data-search') || '';
      const hit = !keyword || haystack.indexOf(keyword) !== -1;
      row.hidden = !hit;
      if (hit) visible++;
    });

    /* 计数文案 */
    if (hubCount) {
      hubCount.textContent = keyword
        ? `找到 ${visible} 首`
        : `共 ${total} 首`;
    }

    /* 一个都没匹配到时给出提示 */
    if (hubEmpty) hubEmpty.hidden = visible !== 0;

    /* 过滤后若当前选中的行被隐藏了，清掉选中态 */
    const selected = hubList.querySelector('.col-item.selected');
    if (selected && selected.hidden) {
      selected.classList.remove('selected');
    }
  }

  searchInput.addEventListener('input', applyFilter);

  /* 搜索框按 Esc 清空 */
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape' && searchInput.value) {
      searchInput.value = '';
      applyFilter();
    }
  });

  applyFilter();
}

/* ============================================================
   聆听 · 广场页交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
        assets/js/collection.js（曲目卡片选中与跳转）
   ============================================================ */

/* ---------- 搜索 ---------- */
/*
  搜索栏按曲名、创作者名、标签过滤，纯前端实现。
  每行的 data-search 属性在构建时写好了这三项的小写拼接，
  这里只做子串匹配，不区分大小写。

  **需要确认才执行**：输入过程中不实时过滤，点了「搜索」按钮
  或在输入框里回车（提交表单）才真正搜索。
*/
const searchForm = document.getElementById('hubSearchForm');
const searchInput = document.getElementById('hubSearch');
const searchReset = document.getElementById('hubSearchReset');
const hubList = document.getElementById('hubList');
const hubCount = document.getElementById('hubCount');
const hubEmpty = document.getElementById('hubEmpty');

if (searchInput && hubList) {
  const rows = [...hubList.querySelectorAll('.col-item')];
  const total = rows.length;

  /* 当前生效的关键词（只有确认过的才生效） */
  let activeKeyword = '';

  function applyFilter(keyword) {
    activeKeyword = keyword;
    let visible = 0;

    rows.forEach(row => {
      const haystack = row.getAttribute('data-search') || '';
      const hit = !keyword || haystack.indexOf(keyword) !== -1;
      row.hidden = !hit;
      row.classList.remove('is-first-visible');
      if (hit) visible++;
    });

    /* 第一行可见的曲目不画分隔线（否则会紧贴列表上边框多出一条线）。
       CSS 只能往后看，无法判断「前面有没有可见行」，故由脚本标记。 */
    const firstVisible = rows.find(row => !row.hidden);
    if (firstVisible) firstVisible.classList.add('is-first-visible');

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

    /* 有生效的关键词时才显示「清除」按钮 */
    if (searchReset) searchReset.hidden = !keyword;
  }

  /* 执行搜索：取输入框内容，确认后才过滤 */
  function runSearch() {
    applyFilter(searchInput.value.trim().toLowerCase());
  }

  /* 点「搜索」按钮或输入框回车都触发搜索。
     回车这里显式处理，不依赖表单的隐式提交（各浏览器表现不一致）。 */
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      runSearch();
    });
  }

  /* 输入框按键：
     - 回车：执行搜索；
     - Esc：清空输入并恢复全部列表。 */
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runSearch();
    } else if (e.key === 'Escape' && searchInput.value) {
      e.preventDefault();
      searchInput.value = '';
      applyFilter('');
    }
  });

  /* 「清除」按钮：清空输入与过滤，恢复全部列表 */
  if (searchReset) {
    searchReset.addEventListener('click', () => {
      searchInput.value = '';
      applyFilter('');
      searchInput.focus();
    });
  }

  /* 初始状态：显示全部曲目 */
  applyFilter('');
}

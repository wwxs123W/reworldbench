(() => {
  const table = document.querySelector('.rw-score-table');
  const sort = document.querySelector('#rw-sort');
  if (table && sort) {
    const body = table.tBodies[0];
    const originalRows = Array.from(body.rows);
    sort.addEventListener('change', () => {
      const column = Number(sort.value);
      const rows = originalRows.slice();
      if (column > 0) {
        rows.sort((a, b) => Number(b.cells[column].textContent) - Number(a.cells[column].textContent));
      }
      for (const header of table.tHead.rows[0].cells) header.removeAttribute('aria-sort');
      if (column > 0) table.tHead.rows[0].cells[column].setAttribute('aria-sort', 'descending');
      body.append(...rows);
    });
  }

  const copyButton = document.querySelector('#rw-copy');
  const code = document.querySelector('#rw-bibtex');
  const feedback = document.querySelector('#rw-copy-feedback');
  if (!copyButton || !code || !feedback) return;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        // The text remains selected for copying from the browser menu.
      }
      if (!copied) {
        feedback.textContent = 'Citation selected. Use your browser’s Copy command.';
        return;
      }
      selection.removeAllRanges();
    }
    feedback.textContent = 'BibTeX copied.';
  });
})();

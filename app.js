const entries = [];

const queryInput = document.querySelector('#dictionary-query');
const clearButton = document.querySelector('#clear-search');
const status = document.querySelector('#search-status');
const results = document.querySelector('#dictionary-results');

function renderDictionary() {
  const query = queryInput.value.trim().toLocaleLowerCase();
  clearButton.hidden = query.length === 0;
  const matches = entries.filter((entry) => {
    const searchableText = [
      entry.nativeWord,
      entry.romanization,
      entry.meaning,
      entry.dialect,
      ...(entry.alternateSpellings || []),
    ].filter(Boolean).join(' ').toLocaleLowerCase();
    return searchableText.includes(query);
  });

  results.replaceChildren();
  if (entries.length === 0) {
    status.textContent = query
      ? 'No entries match this search. The dictionary has no published entries yet.'
      : 'The dictionary is being prepared. No entries have been published yet.';
    return;
  }

  status.textContent = `${matches.length} ${matches.length === 1 ? 'entry' : 'entries'} found.`;
  for (const entry of matches) {
    const card = document.createElement('article');
    card.className = 'entry-card';
    const heading = document.createElement('h3');
    heading.textContent = entry.nativeWord || entry.romanization || 'Word entry';
    card.append(heading);
    for (const value of [entry.romanization, entry.meaning, entry.dialect]) {
      if (value) {
        const detail = document.createElement('p');
        detail.textContent = value;
        card.append(detail);
      }
    }
    results.append(card);
  }
}

queryInput.addEventListener('input', renderDictionary);
clearButton.addEventListener('click', () => {
  queryInput.value = '';
  renderDictionary();
  queryInput.focus();
});

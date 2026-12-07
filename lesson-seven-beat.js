window.SellaSevenBeat = {
  text: '사분음표는 한 박이야. 사과 한 개가 한 박을 나타내.',
  card() {
    return `<div class="seven-beat"><div><span class="seven-symbol">${SellaWorkLearning.art.glyph('♩')}</span><strong>4분음표</strong></div><b>한 박</b><div><span class="seven-apple"><svg viewBox="0 0 100 100" role="img" aria-label="사과 한 개"><path d="M51 28Q47 16 55 9" fill="none" stroke="#65472c" stroke-width="6"/><path d="M54 21Q74 4 81 18Q68 29 54 21" fill="#487849"/><path d="M50 31C21 12 8 42 20 69C30 94 43 87 50 83C58 88 72 94 83 68C95 40 78 12 50 31Z" fill="#de4b49"/><path d="M31 40Q23 47 27 58" fill="none" stroke="#ffd6bb" stroke-width="6" stroke-linecap="round"/></svg></span><strong>사과 한 개</strong></div></div>`;
  }
};

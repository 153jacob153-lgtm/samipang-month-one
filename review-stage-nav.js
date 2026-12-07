window.mountReviewStageNav = function (lastStage, currentStage, goToStage, startReview) {
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', '검수 단계 이동');
  Object.assign(nav.style, {
    position: 'sticky', top: '0', zIndex: '1000', display: 'flex',
    justifyContent: 'center', alignItems: 'center', gap: '8px', flexWrap: 'wrap',
    padding: '6px', background: '#fff7e9', color: '#3c2a20', borderBottom: '1px solid #bd9c78',
    font: 'bold 16px system-ui'
  });
  const home = document.createElement('a');
  home.href = new URLSearchParams(location.search).get('course')==='month-one' ? '/samipang-month-one/month-01-review.html?view=lessons' : '/samipang-month-one/lesson-001-010-test.html?view=lessons';
  home.textContent = '차시 목록';
  function button(label, delta) {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = label;
    control.style.minHeight = '44px';
    control.style.padding = '6px 12px';
    control.addEventListener('click', () => {
      const stage = currentStage();
      const target = stage + delta;
      if (stage === -1 && delta === 1) startReview?.();
      else if (stage >= 0 && target >= 0 && target <= lastStage) goToStage(target);
    });
    return control;
  }
  const back = button('이전 단계', -1);
  const next = button('다음 단계', 1);
  const count = document.createElement('span');
  count.setAttribute('role', 'status');
  nav.append(home, back, count, next);
  document.body.prepend(nav);
  function update() {
    const stage = currentStage();
    back.disabled = stage <= 0;
    next.disabled = (stage < 0 && !startReview) || stage >= lastStage;
    count.textContent = stage < 0 ? '시작 전' : `${stage + 1} / ${lastStage + 1}`;
  }
  update();
  return update;
};

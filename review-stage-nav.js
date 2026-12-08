window.mountReviewStageNav = () => () => {};
window.PilotCourse = {
  finish(container, button = document.createElement('button')) {
    const lesson = Number(new URLSearchParams(location.search).get('lesson')) || 1;
    button.textContent = lesson === 12 ? '한 달 놀이 완료! 차시 목록으로' : '다음 차시로 가자!';
    button.disabled = false;
    button.removeAttribute('aria-disabled');
    if (!button.parentNode) container.append(button);
    button.onclick = () => location.assign('/samipang-month-one/' + (lesson === 12
      ? 'month-01-review.html?view=lessons'
      : 'explain-1-6.html?lesson=' + (lesson+1) + '&v=month-one'));
  }
};

const song = document.getElementById('logoSong');
const play = document.getElementById('play');
const skip = document.getElementById('skip');
const status = document.getElementById('status');
const lessons = document.getElementById('lessons');
let attempt = 0;

function openLessons(message = '') {
  attempt++;
  song.hidden = true;
  song.pause();
  song.currentTime = 0;
  play.disabled = false;
  status.textContent = message;
  lessons.hidden = false;
  document.getElementById('lessonHeading').focus();
}

play.addEventListener('click', async () => {
  const current = ++attempt;
  song.currentTime = 0;
  lessons.hidden = true;
  song.hidden = false;
  status.textContent = '로고송 재생 중';
  try {
    await song.play();
  } catch {
    if (current === attempt) openLessons('로고송을 재생하지 못했어요. 차시는 바로 열 수 있어요.');
  }
});
skip.addEventListener('click', () => openLessons());
song.addEventListener('ended', () => openLessons());
song.addEventListener('error', () => {
  if (!song.hidden) openLessons('로고송을 불러오지 못했어요. 차시는 바로 열 수 있어요.');
});
window.addEventListener('pagehide', () => {
  if (!song.hidden) {
    attempt++;
    song.hidden = true;
    song.pause();
    song.currentTime = 0;
    play.disabled = false;
    status.textContent = '';
    lessons.hidden = false;
  }
});

if (new URLSearchParams(location.search).get('view') === 'lessons') openLessons();

/**
 * 결과 화면 (result_screen.py 변환)
 */

export function render(container, app) {
  const s = app.session;
  container.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'result-container';

  // 제목
  const title = document.createElement('h1');
  title.className = 'result-title';
  title.textContent = '퀴즈 완료!';
  wrap.appendChild(title);

  const quizName = document.createElement('p');
  quizName.className = 'result-quiz-name';
  quizName.textContent = s.quizType === 'A' ? '등급 판별 퀴즈' : '소방시설 퀴즈';
  wrap.appendChild(quizName);

  // 점수 카드
  const card = document.createElement('div');
  card.className = 'score-card';

  const accuracy = s.accuracy;
  let accColor, grade;
  if (accuracy >= 80) { accColor = '#27AE60'; grade = 'A+'; }
  else if (accuracy >= 60) { accColor = '#3498DB'; grade = 'B'; }
  else if (accuracy >= 40) { accColor = '#F39C12'; grade = 'C'; }
  else { accColor = '#E74C3C'; grade = 'D'; }

  const pct = document.createElement('div');
  pct.className = 'score-percentage';
  pct.style.color = accColor;
  pct.textContent = `${accuracy.toFixed(0)}%`;
  card.appendChild(pct);

  const fraction = document.createElement('div');
  fraction.className = 'score-fraction';
  fraction.textContent = `${s.correctCount} / ${s.totalQuestions}`;
  card.appendChild(fraction);

  const detail = document.createElement('div');
  detail.className = 'score-detail';

  const correctEl = document.createElement('span');
  correctEl.className = 'score-correct';
  correctEl.textContent = `정답: ${s.correctCount}개`;
  detail.appendChild(correctEl);

  const incorrectEl = document.createElement('span');
  incorrectEl.className = 'score-incorrect';
  incorrectEl.textContent = `오답: ${s.incorrectCount}개`;
  detail.appendChild(incorrectEl);

  card.appendChild(detail);
  wrap.appendChild(card);

  // O/X 그리드
  const grid = document.createElement('div');
  grid.className = 'ox-grid';

  s.results.forEach(r => {
    const cell = document.createElement('div');
    cell.className = 'ox-cell';

    const num = document.createElement('span');
    num.className = 'ox-num';
    num.textContent = `${r.questionNumber}.`;
    cell.appendChild(num);

    const mark = document.createElement('span');
    mark.className = `ox-mark ${r.correct ? 'correct' : 'incorrect'}`;
    mark.textContent = r.correct ? 'O' : 'X';
    cell.appendChild(mark);

    grid.appendChild(cell);
  });

  wrap.appendChild(grid);

  // 버튼
  const buttons = document.createElement('div');
  buttons.className = 'result-buttons';

  const retryBtn = document.createElement('button');
  retryBtn.className = 'btn-retry';
  retryBtn.textContent = '다시 풀기';
  retryBtn.addEventListener('click', () => {
    app.startQuiz(s.quizType, s.totalQuestions);
  });
  buttons.appendChild(retryBtn);

  const menuBtn = document.createElement('button');
  menuBtn.className = 'btn-back-menu';
  menuBtn.textContent = '메뉴로';
  menuBtn.addEventListener('click', () => app.showMenu());
  buttons.appendChild(menuBtn);

  wrap.appendChild(buttons);
  container.appendChild(wrap);
}

/**
 * A유형: 등급 판별 퀴즈 화면 (quiz_grade.py 변환)
 */
import { getGradeQuestion } from '../quiz-data.js';
import { checkGradeAnswer } from '../answer-checker.js';

const GRADES = ['특급', '1급', '2급', '3급'];
const GRADE_COLORS = ['#E74C3C', '#F39C12', '#3498DB', '#27AE60'];

export function render(container, app) {
  const session = app.session;
  session.currentQuestion++;
  const q = getGradeQuestion();
  let answered = false;

  container.innerHTML = '';

  // 상단바
  const topBar = document.createElement('div');
  topBar.className = 'top-bar';

  const menuBtn = document.createElement('button');
  menuBtn.className = 'btn-menu';
  menuBtn.textContent = '< 메뉴';
  menuBtn.addEventListener('click', () => app.showMenu());
  topBar.appendChild(menuBtn);

  const progress = document.createElement('span');
  progress.className = 'progress-text';
  progress.textContent = `문제 ${session.currentQuestion}/${session.totalQuestions}`;
  topBar.appendChild(progress);

  const score = document.createElement('span');
  score.className = 'score-text';
  score.textContent = `정답: ${session.correctCount}  오답: ${session.incorrectCount}`;
  topBar.appendChild(score);

  container.appendChild(topBar);

  // 본문
  const content = document.createElement('div');
  content.className = 'grade-content';

  // 질문
  const questionText = document.createElement('div');
  questionText.className = 'grade-question-text';
  questionText.textContent = '다음 건축물의 소방안전관리 등급은?';
  content.appendChild(questionText);

  // 건물 정보 카드
  const card = createBuildingCard(q);
  content.appendChild(card);

  // 등급 버튼
  const btnGroup = document.createElement('div');
  btnGroup.className = 'grade-buttons';

  const buttons = {};
  GRADES.forEach((grade, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn-grade';
    btn.style.background = GRADE_COLORS[i];
    btn.textContent = grade;
    btn.addEventListener('click', () => onAnswer(grade));
    btnGroup.appendChild(btn);
    buttons[grade] = btn;
  });
  content.appendChild(btnGroup);

  // 해설 영역
  const explainArea = document.createElement('div');
  explainArea.className = 'explain-area';
  content.appendChild(explainArea);

  // 다음 버튼 영역
  const nextArea = document.createElement('div');
  nextArea.style.textAlign = 'center';
  content.appendChild(nextArea);

  container.appendChild(content);

  function onAnswer(userGrade) {
    if (answered) return;
    answered = true;

    const correct = q.correct_answer;
    const { isCorrect, explanation } = checkGradeAnswer(userGrade, correct, q.explanation);

    session.addResult(isCorrect, userGrade, correct, explanation);

    // 버튼 색상 변경
    GRADES.forEach(grade => {
      const btn = buttons[grade];
      btn.disabled = true;
      if (grade === correct) {
        btn.style.background = '#27AE60';
      } else if (grade === userGrade && !isCorrect) {
        btn.style.background = '#E74C3C';
      } else {
        btn.classList.add('dimmed');
      }
    });

    // 해설 표시
    const resultText = document.createElement('div');
    resultText.className = `result-text ${isCorrect ? 'correct' : 'incorrect'}`;
    resultText.textContent = isCorrect ? 'O 정답!' : `X 오답! (정답: ${correct})`;
    explainArea.appendChild(resultText);

    const explainCard = document.createElement('div');
    explainCard.className = 'explain-card';

    const explainTitle = document.createElement('div');
    explainTitle.className = 'explain-title';
    explainTitle.textContent = '해설:';
    explainCard.appendChild(explainTitle);

    explanation.forEach(reason => {
      const line = document.createElement('div');
      line.className = 'explain-reason';
      line.textContent = `- ${reason}`;
      explainCard.appendChild(line);
    });
    explainArea.appendChild(explainCard);

    // 다음/결과 버튼
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-next';
    if (session.isComplete) {
      nextBtn.textContent = '결과 보기';
      nextBtn.addEventListener('click', () => app.showResult());
    } else {
      nextBtn.textContent = '다음 문제';
      nextBtn.addEventListener('click', () => render(container, app));
    }
    nextArea.appendChild(nextBtn);

    // 스크롤 다운으로 해설 보이게
    content.scrollTop = content.scrollHeight;
  }
}

function createBuildingCard(q) {
  const card = document.createElement('div');
  card.className = 'building-card';

  const info = [
    ['용도', q.building_type_label],
    ['지상층수', `${q.num_floors}층`],
    ['지하층수', `${q.num_underground_floors}층`],
    ['연면적', `${q.total_floor_area.toLocaleString('ko-KR')}㎡`],
    ['높이', `${q.height.toFixed(1)}m`],
  ];

  info.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'info-row';

    const lbl = document.createElement('span');
    lbl.className = 'info-label';
    lbl.textContent = `${label}:`;
    row.appendChild(lbl);

    const val = document.createElement('span');
    val.className = 'info-value';
    val.textContent = value;
    row.appendChild(val);

    card.appendChild(row);
  });

  // 설비 설치 정보 힌트
  const facilities = q.grade_related_facilities || [];
  if (facilities.length > 0) {
    const sep = document.createElement('div');
    sep.className = 'separator';
    card.appendChild(sep);

    const hintTitle = document.createElement('div');
    hintTitle.className = 'facility-hint-title';
    hintTitle.textContent = '주요 설비 설치 여부';
    card.appendChild(hintTitle);

    const hints = document.createElement('div');
    hints.className = 'facility-hints';

    facilities.forEach(([fname, installed]) => {
      const hint = document.createElement('span');
      hint.className = `facility-hint ${installed ? 'installed' : 'not-installed'}`;
      const short = fname.replace('설비', '');
      hint.textContent = `${installed ? 'O' : 'X'} ${short}`;
      hints.appendChild(hint);
    });

    card.appendChild(hints);
  }

  return card;
}

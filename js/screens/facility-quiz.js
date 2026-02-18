/**
 * B유형: 소방시설 판별 퀴즈 화면 (quiz_facility.py 변환)
 */
import { getFacilityQuestion, ALL_FACILITIES, CAT_COLORS } from '../quiz-data.js';
import { checkFacilityAnswer } from '../answer-checker.js';

export function render(container, app) {
  const session = app.session;
  session.currentQuestion++;
  const q = getFacilityQuestion();
  let answered = false;
  const facilityCheckboxes = {};

  container.innerHTML = '';

  const isMobile = window.innerWidth < 768;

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

  const scoreEl = document.createElement('span');
  scoreEl.className = 'score-text';
  scoreEl.textContent = `정답: ${session.correctCount}  오답: ${session.incorrectCount}`;
  topBar.appendChild(scoreEl);

  container.appendChild(topBar);

  // 본문
  const body = document.createElement('div');
  body.className = 'facility-body';

  // ── 좌측: 건물 정보 ──
  const left = document.createElement('div');
  left.className = 'facility-left';

  const questionText = document.createElement('div');
  questionText.className = 'facility-question-text';
  questionText.textContent = '다음 건축물에 필요한\n소방시설을 모두 선택하세요';
  left.appendChild(questionText);

  const card = createFacilityBuildingCard(q);
  left.appendChild(card);

  // 버튼 + 결과 영역 (데스크톱만)
  const btnArea = document.createElement('div');

  if (!isMobile) {
    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn-submit';
    submitBtn.textContent = '제출하기';
    submitBtn.addEventListener('click', () => onSubmit(submitBtn, btnArea));
    btnArea.appendChild(submitBtn);
  }

  const resultArea = document.createElement('div');
  resultArea.className = 'facility-result';
  btnArea.appendChild(resultArea);

  left.appendChild(btnArea);
  body.appendChild(left);

  // ── 우측: 설비 체크박스 ──
  const right = document.createElement('div');
  right.className = 'facility-right';

  ALL_FACILITIES.forEach(({ category, facilities }) => {
    const header = document.createElement('div');
    header.className = 'category-header';
    header.style.background = CAT_COLORS[category] || '#333';
    header.textContent = category;
    right.appendChild(header);

    facilities.forEach(fname => {
      const row = document.createElement('div');
      row.className = 'checkbox-row';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      row.appendChild(cb);

      const lbl = document.createElement('span');
      lbl.textContent = fname;
      row.appendChild(lbl);

      // 행 전체 클릭으로 체크박스 토글
      row.addEventListener('click', (e) => {
        if (answered) return;
        if (e.target !== cb) {
          cb.checked = !cb.checked;
        }
      });

      right.appendChild(row);
      facilityCheckboxes[fname] = { checkbox: cb, row };
    });
  });

  body.appendChild(right);
  container.appendChild(body);

  // 모바일: 하단 고정 제출 버튼
  if (isMobile) {
    const mobileSubmitWrap = document.createElement('div');
    mobileSubmitWrap.className = 'facility-mobile-submit';

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn-submit';
    submitBtn.textContent = '제출하기';
    submitBtn.addEventListener('click', () => onSubmit(submitBtn, resultArea, mobileSubmitWrap));
    mobileSubmitWrap.appendChild(submitBtn);

    container.appendChild(mobileSubmitWrap);
  }

  function onSubmit(submitBtn, resultContainer, mobileWrap) {
    if (answered) return;
    answered = true;

    // 선택된 설비 수집
    const userSelected = new Set();
    for (const [fname, { checkbox }] of Object.entries(facilityCheckboxes)) {
      if (checkbox.checked) userSelected.add(fname);
    }

    const { isCorrect, correctPicks, missed, extra, scoreText } =
      checkFacilityAnswer(userSelected, q.correct_facilities);

    // 세션 기록
    session.addResult(isCorrect, userSelected, q.correct_facilities, [scoreText]);

    // 체크박스 색상 변경 + 비활성화
    for (const [fname, { checkbox, row }] of Object.entries(facilityCheckboxes)) {
      checkbox.disabled = true;
      if (correctPicks.has(fname)) {
        row.className = 'checkbox-row correct-pick';
      } else if (missed.has(fname)) {
        row.className = 'checkbox-row missed';
      } else if (extra.has(fname)) {
        row.className = 'checkbox-row extra';
      } else {
        row.className = 'checkbox-row disabled-neutral';
      }
    }

    // 제출 버튼 → 다음/결과 버튼으로 교체
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-submit';
    if (session.isComplete) {
      nextBtn.textContent = '결과 보기';
      nextBtn.addEventListener('click', () => app.showResult());
    } else {
      nextBtn.textContent = '다음 문제';
      nextBtn.addEventListener('click', () => render(container, app));
    }

    submitBtn.replaceWith(nextBtn);

    // 결과 표시
    const resultText = document.createElement('div');
    resultText.className = `result-text ${isCorrect ? 'correct' : 'incorrect'}`;
    resultText.textContent = isCorrect ? `O 정답! (${scoreText})` : `X 오답 (${scoreText})`;
    resultContainer.appendChild(resultText);

    // 범례
    const legend = document.createElement('div');
    legend.className = 'legend-row';
    [
      ['#D5F5E3', '정답'],
      ['#FDEBD0', '놓침'],
      ['#FADBD8', '오선택'],
    ].forEach(([color, text]) => {
      const item = document.createElement('div');
      item.className = 'legend-item';

      const swatch = document.createElement('span');
      swatch.className = 'legend-color';
      swatch.style.background = color;
      item.appendChild(swatch);

      const label = document.createElement('span');
      label.textContent = text;
      item.appendChild(label);

      legend.appendChild(item);
    });
    resultContainer.appendChild(legend);
  }
}

function createFacilityBuildingCard(q) {
  const card = document.createElement('div');
  card.className = 'building-card';

  const info = [
    ['용도분류', q.building_type_label],
    ['연면적', `${q.total_floor_area.toLocaleString('ko-KR')}㎡`],
    ['지상층수', `${q.num_floors}층`],
    ['지하층수', `${q.num_underground_floors}층`],
    ['무창층', q.has_windowless ? '있음' : '없음'],
    ['수용인원', q.occupancy ? `${q.occupancy}명` : '미산정'],
    ['내화구조', q.is_fireproof ? '예' : '아니오'],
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

  return card;
}

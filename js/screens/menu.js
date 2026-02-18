/**
 * 메인 메뉴 화면 (app.py _show_menu 변환)
 */

export function render(container, app) {
  container.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'menu-container';

  // 제목
  const title = document.createElement('h1');
  title.className = 'menu-title';
  title.textContent = '소방안전 퀴즈';
  wrap.appendChild(title);

  const subtitle = document.createElement('p');
  subtitle.className = 'menu-subtitle';
  subtitle.textContent = '소방안전관리대상물 등급 & 소방시설 판별';
  wrap.appendChild(subtitle);

  // 퀴즈 유형 카드
  const cards = document.createElement('div');
  cards.className = 'type-cards';

  let selectedType = 'A';

  const cardA = createTypeCard(
    'A. 등급 판별 퀴즈',
    '건물 정보를 보고\n특급/1급/2급/3급 판별',
    'type-a'
  );
  cardA.classList.add('selected');

  const cardB = createTypeCard(
    'B. 소방시설 퀴즈',
    '건물 정보를 보고\n필요한 소방시설 선택',
    'type-b'
  );

  cardA.addEventListener('click', () => {
    selectedType = 'A';
    cardA.classList.add('selected');
    cardB.classList.remove('selected');
  });

  cardB.addEventListener('click', () => {
    selectedType = 'B';
    cardB.classList.add('selected');
    cardA.classList.remove('selected');
  });

  cards.appendChild(cardA);
  cards.appendChild(cardB);
  wrap.appendChild(cards);

  // 문제 수 선택
  const countRow = document.createElement('div');
  countRow.className = 'question-count-row';

  const countLabel = document.createElement('label');
  countLabel.textContent = '문제 수:';
  countRow.appendChild(countLabel);

  const countSelect = document.createElement('select');
  [5, 10, 15, 20].forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    opt.textContent = n;
    if (n === 10) opt.selected = true;
    countSelect.appendChild(opt);
  });
  countRow.appendChild(countSelect);
  wrap.appendChild(countRow);

  // 시작 버튼
  const startBtn = document.createElement('button');
  startBtn.className = 'btn-start';
  startBtn.textContent = '시작하기';
  startBtn.addEventListener('click', () => {
    const numQ = parseInt(countSelect.value);
    app.startQuiz(selectedType, numQ);
  });
  wrap.appendChild(startBtn);

  container.appendChild(wrap);
}

function createTypeCard(title, desc, extraClass) {
  const card = document.createElement('div');
  card.className = `type-card ${extraClass || ''}`;

  const h = document.createElement('div');
  h.className = 'type-card-title';
  h.textContent = title;
  card.appendChild(h);

  const p = document.createElement('div');
  p.className = 'type-card-desc';
  p.textContent = desc;
  card.appendChild(p);

  return card;
}

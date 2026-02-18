/**
 * 퀴즈 문제 데이터 로드/출제 모듈
 * Python question_generator.py의 JSON 문제은행 로직만 변환
 */

// 전체 설비 목록 (카테고리별 순서) - FireSafetyEngine.all_rules의 facility_name 기준
export const ALL_FACILITIES = [
  { category: '소화설비', facilities: ['소화기구', '주거용 주방자동소화장치', '상업용 주방자동소화장치', '옥내소화전설비', '스프링클러설비', '간이스프링클러설비', '물분무등소화설비', '옥외소화전설비'] },
  { category: '경보설비', facilities: ['단독경보형감지기', '비상경보설비', '자동화재탐지설비', '시각경보기', '화재알림설비', '비상방송설비', '자동화재속보설비', '통합감시시설', '누전경보기', '가스누설경보기'] },
  { category: '피난구조설비', facilities: ['피난기구', '인명구조기구', '유도등', '비상조명등', '휴대용비상조명등'] },
  { category: '소화용수설비', facilities: ['상수도소화용수설비', '소화수조·저수조'] },
  { category: '소화활동설비', facilities: ['제연설비', '연결송수관설비', '연결살수설비', '비상콘센트설비', '무선통신보조설비', '연소방지설비'] },
];

// 카테고리 색상 (app.py CAT_COLORS)
export const CAT_COLORS = {
  '소화설비': '#E74C3C',
  '경보설비': '#F39C12',
  '피난구조설비': '#27AE60',
  '소화용수설비': '#3498DB',
  '소화활동설비': '#8E44AD',
};

let gradeBank = [];
let facilityBank = [];
let gradeIdx = 0;
let facilityIdx = 0;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function loadQuestionData() {
  const [gradeData, facilityData] = await Promise.all([
    fetch('data/grade_questions.json').then(r => r.json()),
    fetch('data/facility_questions.json').then(r => r.json()),
  ]);
  gradeBank = shuffle(gradeData);
  facilityBank = shuffle(facilityData);
  gradeIdx = 0;
  facilityIdx = 0;
}

export function getGradeQuestion() {
  if (gradeIdx >= gradeBank.length) {
    gradeBank = shuffle(gradeBank);
    gradeIdx = 0;
  }
  const q = gradeBank[gradeIdx++];
  // grade_related_facilities: [[name, bool], ...] -> 그대로 사용
  return q;
}

export function getFacilityQuestion() {
  if (facilityIdx >= facilityBank.length) {
    facilityBank = shuffle(facilityBank);
    facilityIdx = 0;
  }
  const q = facilityBank[facilityIdx++];
  // correct_facilities를 Set으로 변환 (원본 배열 보존을 위해 복사)
  return {
    ...q,
    correct_facilities: new Set(q.correct_facilities),
  };
}

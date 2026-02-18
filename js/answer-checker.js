/**
 * 정답 검증 로직 (answer_checker.py 1:1 변환)
 */

export function checkGradeAnswer(userAnswer, correctAnswer, explanation) {
  const isCorrect = userAnswer === correctAnswer;
  return { isCorrect, explanation };
}

export function checkFacilityAnswer(userSelected, correctFacilities) {
  const correctPicks = new Set([...userSelected].filter(x => correctFacilities.has(x)));
  const missed = new Set([...correctFacilities].filter(x => !userSelected.has(x)));
  const extra = new Set([...userSelected].filter(x => !correctFacilities.has(x)));

  const isCorrect = missed.size === 0 && extra.size === 0;
  const scoreText = `${correctPicks.size}/${correctFacilities.size}개 일치`;

  return { isCorrect, correctPicks, missed, extra, scoreText };
}

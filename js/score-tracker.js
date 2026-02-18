/**
 * 퀴즈 세션 관리 (score_tracker.py 변환)
 */

export class QuizSession {
  constructor(quizType, totalQuestions) {
    this.quizType = quizType;       // "A" or "B"
    this.totalQuestions = totalQuestions;
    this.currentQuestion = 0;
    this.results = [];
  }

  get correctCount() {
    return this.results.filter(r => r.correct).length;
  }

  get incorrectCount() {
    return this.results.filter(r => !r.correct).length;
  }

  get accuracy() {
    if (!this.results.length) return 0;
    return (this.correctCount / this.results.length) * 100;
  }

  get isComplete() {
    return this.results.length >= this.totalQuestions;
  }

  addResult(correct, userAnswer, correctAnswer, explanation) {
    this.results.push({
      questionNumber: this.results.length + 1,
      correct,
      userAnswer,
      correctAnswer,
      explanation,
    });
  }
}

/**
 * 메인 앱 진입점: 화면 전환, 데이터 로딩
 */
import { loadQuestionData } from './quiz-data.js';
import { QuizSession } from './score-tracker.js';
import { render as renderMenu } from './screens/menu.js';
import { render as renderGradeQuiz } from './screens/grade-quiz.js';
import { render as renderFacilityQuiz } from './screens/facility-quiz.js';
import { render as renderResult } from './screens/result.js';

const screens = {
  loading: document.getElementById('screen-loading'),
  menu: document.getElementById('screen-menu'),
  grade: document.getElementById('screen-grade'),
  facility: document.getElementById('screen-facility'),
  result: document.getElementById('screen-result'),
};

const app = {
  session: null,

  showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  },

  showMenu() {
    this.showScreen('menu');
    renderMenu(screens.menu, this);
  },

  startQuiz(type, numQuestions) {
    this.session = new QuizSession(type, numQuestions);
    if (type === 'A') {
      this.showScreen('grade');
      renderGradeQuiz(screens.grade, this);
    } else {
      this.showScreen('facility');
      renderFacilityQuiz(screens.facility, this);
    }
  },

  showResult() {
    this.showScreen('result');
    renderResult(screens.result, this);
  },
};

// 앱 초기화
async function init() {
  try {
    await loadQuestionData();
    app.showMenu();
  } catch (err) {
    screens.loading.innerHTML = `
      <div class="loading-content">
        <p style="color: #E74C3C;">데이터 로딩 실패</p>
        <p style="font-size: 12px; color: #95A5A6;">${err.message}</p>
        <button onclick="location.reload()" style="margin-top:12px;padding:8px 20px;border:none;background:#3498DB;color:white;border-radius:6px;cursor:pointer;">다시 시도</button>
      </div>
    `;
  }
}

// Service Worker 등록
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

init();

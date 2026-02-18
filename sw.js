const CACHE_NAME = 'quiz-v1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './js/quiz-data.js',
  './js/answer-checker.js',
  './js/score-tracker.js',
  './js/screens/menu.js',
  './js/screens/grade-quiz.js',
  './js/screens/facility-quiz.js',
  './js/screens/result.js',
  './data/grade_questions.json',
  './data/facility_questions.json',
  './manifest.json',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

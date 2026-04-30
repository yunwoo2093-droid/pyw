import { categories, getQuestionsByCategory } from './data.js';

const STORAGE_KEY_CATEGORY_SCORES = 'quizCategoryScores';
const STORAGE_KEY_TOTAL_SCORE = 'quizTotalScore';
const STORAGE_KEY_LEADERBOARD = 'quizLeaderboard';

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getCategoryScores() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY_CATEGORY_SCORES) || '{}');
}

function saveCategoryScore(categoryId, score, total) {
  const scores = getCategoryScores();
  scores[categoryId] = { score, total, completed: true };
  localStorage.setItem(STORAGE_KEY_CATEGORY_SCORES, JSON.stringify(scores));
  updateTotalScore();
}

function getTotalScore() {
  return parseInt(localStorage.getItem(STORAGE_KEY_TOTAL_SCORE) || '0', 10);
}

function updateTotalScore() {
  const categoryScores = getCategoryScores();
  const total = Object.values(categoryScores).reduce((sum, cat) => sum + (cat.score || 0), 0);
  localStorage.setItem(STORAGE_KEY_TOTAL_SCORE, total.toString());
  return total;
}

function getLeaderboard() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY_LEADERBOARD) || '[]');
}

function saveToLeaderboard(name, score) {
  const leaderboard = getLeaderboard();
  leaderboard.push({
    name: name.trim().substring(0, 20),
    score,
    date: new Date().toISOString()
  });
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.date) - new Date(b.date);
  });
  localStorage.setItem(STORAGE_KEY_LEADERBOARD, JSON.stringify(leaderboard.slice(0, 100)));
}

function getRankTitle(score) {
  if (score >= 360) return { icon: '🏆', title: '퀴즈 마스터', class: 'master' };
  if (score >= 280) return { icon: '🥇', title: '지식인', class: 'expert' };
  if (score >= 200) return { icon: '🥈', title: '도전자', class: 'challenger' };
  if (score >= 120) return { icon: '🥉', title: '학습자', class: 'learner' };
  return { icon: '📚', title: '입문자', class: 'beginner' };
}

const state = {
  currentScreen: 'home',
  currentCategory: null,
  currentIndex: 0,
  score: 0,
  categoryScore: 0,
  answers: [],
  selectedQuestions: [],
  shuffledOptions: [],
  feedbackShown: false,
  completedCategories: [],
  isRegistered: false
};

const router = {
  navigate(screen, params = {}) {
    Object.assign(state, params);
    state.currentScreen = screen;
    this.render();
  },

  render() {
    document.querySelectorAll('[id^="screen-"]').forEach(el => {
      el.style.display = 'none';
    });
    const screenEl = document.getElementById(`screen-${state.currentScreen}`);
    if (screenEl) {
      screenEl.style.display = 'block';
    }
    this.renderContent();
  },

  renderContent() {
    switch (state.currentScreen) {
      case 'home':
        renderHomeScreen();
        break;
      case 'category':
        renderCategoryScreen();
        break;
      case 'quiz':
        renderQuizScreen();
        break;
      case 'cat-result':
        renderCatResultScreen();
        break;
      case 'result':
        renderResultScreen();
        break;
      case 'leaderboard':
        renderLeaderboardScreen();
        break;
    }
  }
};

function renderHomeScreen() {
  const container = document.getElementById('home-content');
  if (!container) return;

  const totalScore = getTotalScore();
  const completedCount = Object.values(getCategoryScores()).filter(c => c.completed).length;

  container.innerHTML = `
    <div class="home-icon">🧠</div>
    <h1 class="home-title">상식 퀴즈</h1>
    <p class="home-desc">한국사, 과학, 지리, 일반상식<br>4개 카테고리 40문제를 풀어보세요!</p>
    
    ${completedCount > 0 ? `
      <div class="home-stats">
        <div class="home-stat">
          <span class="stat-value">${completedCount}/4</span>
          <span class="stat-label">완료</span>
        </div>
        <div class="home-stat">
          <span class="stat-value">${totalScore}</span>
          <span class="stat-label">누적점수</span>
        </div>
      </div>
    ` : ''}
    
    <div class="home-buttons">
      <button class="btn-primary btn-start" onclick="router.navigate('category')">
        <span class="btn-icon">▶</span>
        게임 시작
      </button>
      <button class="btn-secondary" onclick="router.navigate('leaderboard')">
        <span class="btn-icon">🏅</span>
        순위표
      </button>
    </div>
  `;
}

function renderCategoryScreen() {
  const container = document.getElementById('category-content');
  if (!container) return;

  const categoryScores = getCategoryScores();
  const totalScore = getTotalScore();
  const completedCount = Object.values(categoryScores).filter(c => c.completed).length;

  container.innerHTML = `
    <div class="cat-header">
      <button class="btn-back" onclick="router.navigate('home')">←</button>
      <h2>카테고리 선택</h2>
      <div class="cat-header-score">
        <span class="score-icon">⭐</span>
        <span class="score-value">${totalScore}</span>
      </div>
    </div>
    
    <div class="progress-info">
      <span>진행 상황</span>
      <span>${completedCount}/4 완료</span>
    </div>
    <div class="overall-progress">
      <div class="overall-fill" style="width: ${(completedCount / 4) * 100}%"></div>
    </div>
    
    <div class="category-grid">
      ${categories.map((cat, idx) => {
        const catData = categoryScores[cat.id] || { completed: false, score: 0, total: 0 };
        const isLocked = idx > 0 && !categoryScores[categories[idx - 1].id]?.completed;
        return `
          <button class="category-card ${catData.completed ? 'completed' : ''} ${isLocked ? 'locked' : ''}"
                  onclick="${isLocked ? '' : `startQuiz('${cat.id}')`}"
                  ${isLocked ? 'disabled' : ''}>
            <span class="card-icon">${isLocked ? '🔒' : cat.icon}</span>
            <span class="card-name">${cat.name}</span>
            ${catData.completed ? `
              <span class="card-score">${catData.score * 10}점</span>
            ` : `
              <span class="card-status">${isLocked ? '이전 카테고리 먼저' : '10문제'}</span>
            `}
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function renderQuizScreen() {
  const container = document.getElementById('quiz-content');
  if (!container) return;

  const q = state.selectedQuestions[state.currentIndex];
  const categoryName = categories.find(c => c.id === state.currentCategory)?.name || '';
  const total = state.selectedQuestions.length;
  const progress = ((state.currentIndex) / total) * 100;
  const answered = state.answers[state.currentIndex];

  container.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-top">
        <span class="quiz-cat">${categoryName}</span>
        <span class="quiz-points">${state.categoryScore * 10}점</span>
      </div>
      <div class="quiz-progress">
        <div class="quiz-fill" style="width: ${progress}%"></div>
      </div>
      <div class="quiz-meta">
        <span class="quiz-num">${state.currentIndex + 1} / ${total}</span>
        <button class="btn-quit" onclick="quitQuiz()">나가기</button>
      </div>
    </div>
    
    <div class="quiz-card">
      <p class="quiz-text">${q.question}</p>
    </div>
    
    <div class="options-list">
      ${state.shuffledOptions.map((opt, i) => {
        const originalIndex = opt.originalIndex;
        const isCorrect = originalIndex === q.answer;
        const isSelected = answered === originalIndex;
        const showResult = state.feedbackShown;
        return `
          <button class="option-card ${showResult ? (isCorrect ? 'correct' : (isSelected ? 'wrong' : 'dimmed')) : ''}"
                  ${showResult ? 'disabled' : ''}
                  onclick="selectAnswer(${originalIndex})">
            <span class="opt-num">${i + 1}</span>
            <span class="opt-text">${opt.text}</span>
            ${showResult ? `<span class="opt-icon">${isCorrect ? '✓' : (isSelected ? '✗' : '')}</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>
    
    ${state.feedbackShown ? `
      <div class="feedback-card ${answered === q.answer ? 'correct' : 'wrong'}">
        <span class="feedback-icon">${answered === q.answer ? '🎉' : '😅'}</span>
        <span class="feedback-msg">${answered === q.answer ? '정답입니다!' : '오답이에요!'}</span>
      </div>
      <div class="explanation-card">
        <span class="exp-label">💡 해설</span>
        <p class="exp-text">${q.explanation}</p>
      </div>
      <button class="btn-next" onclick="nextQuestion()">
        ${state.currentIndex < state.selectedQuestions.length - 1 ? '다음 문제 →' : '결과 보기 →'}
      </button>
    ` : ''}
  `;
}

function renderCatResultScreen() {
  const container = document.getElementById('cat-result-content');
  if (!container) return;

  const total = state.selectedQuestions.length;
  const catScore = state.categoryScore;
  const points = catScore * 10;
  const correctCount = state.answers.filter((a, i) => a === state.selectedQuestions[i].answer).length;
  const wrongCount = total - correctCount;
  const categoryName = categories.find(c => c.id === state.currentCategory)?.name || '';
  const percentage = Math.round((catScore / total) * 100);

  saveCategoryScore(state.currentCategory, catScore, total);

  const currentIdx = categories.findIndex(c => c.id === state.currentCategory);
  const hasNext = currentIdx < categories.length - 1;

  container.innerHTML = `
    <div class="result-header">
      <span class="result-icon">${percentage >= 70 ? '🎊' : '💪'}</span>
      <h2>${categoryName} 완료!</h2>
    </div>
    
    <div class="result-score-card ${percentage >= 70 ? 'good' : 'bad'}">
      <div class="score-circle">
        <span class="score-pct">${percentage}%</span>
      </div>
      <div class="score-detail">
        <span class="score-pts">${points}점</span>
        <span class="score-break">${catScore} / ${total} 정답</span>
      </div>
    </div>
    
    <div class="result-bars">
      <div class="bar-item">
        <span class="bar-label correct-label">✓ 정답</span>
        <div class="bar-track">
          <div class="bar-fill correct-fill" style="width: ${(correctCount / total) * 100}%"></div>
        </div>
        <span class="bar-count">${correctCount}개</span>
      </div>
      <div class="bar-item">
        <span class="bar-label wrong-label">✗ 오답</span>
        <div class="bar-track">
          <div class="bar-fill wrong-fill" style="width: ${(wrongCount / total) * 100}%"></div>
        </div>
        <span class="bar-count">${wrongCount}개</span>
      </div>
    </div>
    
    <div class="result-actions">
      ${hasNext ? `
        <button class="btn-primary" onclick="goToNextCategory()">
          다음: ${categories[currentIdx + 1].icon} ${categories[currentIdx + 1].name}
        </button>
      ` : `
        <button class="btn-gold" onclick="showFinalResult()">
          🏆 최종 결과 보기
        </button>
      `}
      <button class="btn-outline" onclick="router.navigate('home')">
        처음으로
      </button>
    </div>
  `;
}

function renderResultScreen() {
  const container = document.getElementById('result-content');
  if (!container) return;

  const categoryScores = getCategoryScores();
  const totalScore = getTotalScore();
  const maxScore = categories.length * 10 * 10;
  const percentage = Math.round((totalScore / maxScore) * 100);
  const rankInfo = getRankTitle(totalScore);

  const catData = categories.map(cat => ({
    ...cat,
    score: (categoryScores[cat.id]?.score || 0) * 10,
    max: 100
  }));

  container.innerHTML = `
    <div class="final-header">
      <span class="final-rank-icon">${rankInfo.icon}</span>
      <h2 class="final-rank-title">${rankInfo.title}</h2>
    </div>
    
    <div class="final-score-display">
      <span class="final-number">${totalScore}</span>
      <span class="final-max">/ ${maxScore}점</span>
    </div>
    
    <div class="final-rate">${percentage}% 정답률</div>
    
    <div class="cat-graph">
      <h3 class="graph-title">카테고리별 점수</h3>
      ${catData.map(cat => `
        <div class="graph-row">
          <span class="graph-label">${cat.icon} ${cat.name}</span>
          <div class="graph-bar">
            <div class="graph-fill" style="width: ${(cat.score / cat.max) * 100}%"></div>
          </div>
          <span class="graph-value">${cat.score}점</span>
        </div>
      `).join('')}
    </div>
    
    ${!state.isRegistered ? `
      <div class="register-section">
        <input type="text" id="nickname-input" class="nickname-input" 
               placeholder="닉네임 입력 (최대 20자)" maxlength="20">
        <button class="btn-register" onclick="registerScore()">
          🏅 순위 등록
        </button>
      </div>
    ` : `
      <div class="registered-msg">
        ✅ 순위에 등록되었습니다!
      </div>
    `}
    
    <div class="final-buttons">
      <button class="btn-primary" onclick="router.navigate('leaderboard')">
        🏅 순위표 보기
      </button>
      <button class="btn-secondary" onclick="resetAndRestart()">
        🔄 다시 하기
      </button>
      <button class="btn-outline" onclick="router.navigate('home')">
        🏠 홈으로
      </button>
    </div>
  `;
}

function renderLeaderboardScreen() {
  const container = document.getElementById('leaderboard-content');
  if (!container) return;

  const leaderboard = getLeaderboard().slice(0, 10);
  const userRank = getLeaderboard().findIndex(e => e.name === state.lastRegisteredName);
  const totalPlayers = getLeaderboard().length;

  container.innerHTML = `
    <div class="lb-header">
      <button class="btn-back" onclick="router.navigate('result')">←</button>
      <h2>🏅 순위표</h2>
      <span class="lb-total">${totalPlayers}명 참여</span>
    </div>
    
    <div class="lb-table">
      <div class="lb-row header">
        <span class="col-rank">순위</span>
        <span class="col-name">닉네임</span>
        <span class="col-score">점수</span>
        <span class="col-ranktitle">등급</span>
      </div>
      ${leaderboard.length === 0 ? `
        <div class="lb-empty">
          <span>등록된 기록이 없습니다.</span>
          <span>퀴즈를 완료하고 순위에 도전하세요!</span>
        </div>
      ` : leaderboard.map((entry, i) => {
        const title = getRankTitle(entry.score);
        return `
          <div class="lb-row ${i < 3 ? 'top-' + (i + 1) : ''}">
            <span class="col-rank">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1)}</span>
            <span class="col-name">${escapeHtml(entry.name)}</span>
            <span class="col-score">${entry.score}</span>
            <span class="col-ranktitle">${title.icon}</span>
          </div>
        `;
      }).join('')}
    </div>
    
    ${userRank >= 10 && state.lastRegisteredName ? `
      <div class="lb-user-rank">
        <span>내 순위: ${userRank + 1}위 (${state.lastRegisteredName}, ${state.lastScore}점)</span>
      </div>
    ` : ''}
    
    <button class="btn-outline btn-full" onclick="router.navigate('home')">
      돌아가기
    </button>
  `;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function startQuiz(categoryId) {
  const questions = getQuestionsByCategory(categoryId);
  state.currentCategory = categoryId;
  state.currentIndex = 0;
  state.categoryScore = 0;
  state.answers = new Array(questions.length).fill(null);
  state.selectedQuestions = questions;
  state.shuffledOptions = shuffleQuestionsOptions(questions);
  state.feedbackShown = false;
  router.navigate('quiz');
}

function shuffleQuestionsOptions(questions) {
  return questions.map(q => {
    const optionsWithIndex = q.options.map((text, i) => ({ text, originalIndex: i }));
    return shuffleArray(optionsWithIndex);
  });
}

function selectAnswer(index) {
  if (state.feedbackShown) return;

  const q = state.selectedQuestions[state.currentIndex];
  state.answers[state.currentIndex] = index;
  if (index === q.answer) {
    state.categoryScore++;
  }
  state.feedbackShown = true;
  router.renderContent();
}

function nextQuestion() {
  state.feedbackShown = false;
  if (state.currentIndex < state.selectedQuestions.length - 1) {
    state.currentIndex++;
    router.renderContent();
  } else {
    router.navigate('cat-result');
  }
}

function quitQuiz() {
  if (confirm('정말 나가시겠습니까? 현재 점수는 저장되지 않습니다.')) {
    router.navigate('home');
  }
}

function goToNextCategory() {
  const currentIndex = categories.findIndex(c => c.id === state.currentCategory);
  const nextCat = categories[currentIndex + 1];
  if (nextCat) {
    startQuiz(nextCat.id);
  }
}

function showFinalResult() {
  state.isRegistered = false;
  state.lastRegisteredName = '';
  state.lastScore = getTotalScore();
  router.navigate('result');
}

function registerScore() {
  const input = document.getElementById('nickname-input');
  if (!input) return;
  const name = input.value.trim();
  if (!name) {
    alert('닉네임을 입력해주세요.');
    return;
  }
  const score = getTotalScore();
  saveToLeaderboard(name, score);
  state.isRegistered = true;
  state.lastRegisteredName = name;
  state.lastScore = score;
  router.renderContent();
}

function resetAndRestart() {
  localStorage.removeItem(STORAGE_KEY_CATEGORY_SCORES);
  localStorage.removeItem(STORAGE_KEY_TOTAL_SCORE);
  router.navigate('home');
}

window.router = router;
window.startQuiz = startQuiz;
window.selectAnswer = selectAnswer;
window.nextQuestion = nextQuestion;
window.quitQuiz = quitQuiz;
window.goToNextCategory = goToNextCategory;
window.showFinalResult = showFinalResult;
window.registerScore = registerScore;
window.resetAndRestart = resetAndRestart;

document.addEventListener('DOMContentLoaded', () => {
  router.navigate('home');
});

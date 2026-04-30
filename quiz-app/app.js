const router = {
    screens: ['home', 'category', 'quiz', 'cat-result', 'result', 'leaderboard'],

    categories: ['한국사', '과학', '지리', '일반상식'],

    state: {
        currentScreen: 'home',
        currentCategory: null,
        currentIndex: 0,
        score: 0,
        totalScore: 0,
        answers: [],
        categoryScores: {},
        completedCategories: [],
        shuffledOptions: [],
        isAnswered: false,
        finalScore: 0
    },

    init() {
        this.loadState();
        this.showScreen('home');
    },

    loadState() {
        const saved = localStorage.getItem('quizTotalScore');
        this.state.totalScore = saved ? parseInt(saved) : 0;
    },

    saveState() {
        localStorage.setItem('quizTotalScore', this.state.totalScore);
    },

    navigate(screen, params = {}) {
        if (!this.screens.includes(screen)) {
            console.error('Invalid screen:', screen);
            return;
        }

        if (screen === 'category') {
            this.renderCategoryScreen();
        } else if (screen === 'quiz' && params.category) {
            this.startQuiz(params.category);
        } else if (screen === 'leaderboard') {
            this.renderLeaderboard();
        }

        this.state.currentScreen = screen;
        this.showScreen(screen);
    },

    showScreen(screen) {
        this.screens.forEach(s => {
            const element = document.getElementById(`screen-${s}`);
            if (element) {
                element.classList.toggle('active', s === screen);
            }
        });
    },

    renderCategoryScreen() {
        document.getElementById('total-score').textContent = this.state.totalScore;

        const grid = document.getElementById('category-grid');
        const categoryIcons = {
            '한국사': '🏛️',
            '과학': '🔬',
            '지리': '🌍',
            '일반상식': '💡'
        };

        grid.innerHTML = this.categories.map(cat => {
            const completed = this.state.completedCategories.includes(cat);
            const score = this.state.categoryScores[cat] || 0;
            const statusClass = completed ? 'completed' : '';

            return `
                <button class="category-card ${statusClass}" onclick="router.navigate('quiz', { category: '${cat}' })">
                    <span class="category-icon">${categoryIcons[cat]}</span>
                    <span class="category-name">${cat}</span>
                    ${completed ? `<span class="category-score">${score}점</span>` : ''}
                </button>
            `;
        }).join('');
    },

    startQuiz(category) {
        this.state.currentCategory = category;
        this.state.currentIndex = 0;
        this.state.score = 0;
        this.state.answers = [];
        this.state.isAnswered = false;

        this.renderQuizScreen();
    },

    getCategoryQuestions(category) {
        return quizData.filter(q => q.category === category);
    },

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    renderQuizScreen() {
        const questions = this.getCategoryQuestions(this.state.currentCategory);
        const question = questions[this.state.currentIndex];

        if (!question) {
            this.showCategoryResult();
            return;
        }

        const shuffled = this.shuffleArray(question.options.map((opt, idx) => ({
            text: opt,
            originalIndex: idx
        })));

        this.state.shuffledOptions = shuffled;
        this.state.isAnswered = false;

        document.getElementById('quiz-category').textContent = question.category;
        document.getElementById('quiz-progress').textContent =
            `${this.state.currentIndex + 1} / ${questions.length}`;

        const progressPercent = ((this.state.currentIndex) / questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progressPercent}%`;

        document.getElementById('quiz-question').textContent = question.question;
        document.getElementById('current-score').textContent = this.state.score;

        const optionsContainer = document.getElementById('quiz-options');
        const labels = ['①', '②', '③', '④'];

        optionsContainer.innerHTML = shuffled.map((opt, idx) => `
            <button class="option-btn" data-index="${idx}" data-original="${opt.originalIndex}">
                <span class="option-label">${labels[idx]}</span>
                <span class="option-text">${opt.text}</span>
            </button>
        `).join('');

        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectAnswer(parseInt(btn.dataset.index)));
        });

        document.getElementById('quiz-feedback').innerHTML = '';
    },

    selectAnswer(selectedIdx) {
        if (this.state.isAnswered) return;
        this.state.isAnswered = true;

        const questions = this.getCategoryQuestions(this.state.currentCategory);
        const question = questions[this.state.currentIndex];
        const selected = this.state.shuffledOptions[selectedIdx];
        const isCorrect = selected.originalIndex === question.answer;

        this.state.answers.push({
            questionId: question.id,
            selectedIndex: selectedIdx,
            originalIndex: selected.originalIndex,
            isCorrect
        });

        if (isCorrect) {
            this.state.score += 10;
        }
        document.getElementById('current-score').textContent = this.state.score;

        const optionBtns = document.querySelectorAll('.option-btn');
        optionBtns.forEach((btn, idx) => {
            btn.disabled = true;
            const originalIdx = this.state.shuffledOptions[idx].originalIndex;

            if (originalIdx === question.answer) {
                btn.classList.add('correct');
            } else if (idx === selectedIdx && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        const feedback = document.getElementById('quiz-feedback');
        if (isCorrect) {
            feedback.innerHTML = `
                <div class="feedback-message correct-feedback">
                    <span class="feedback-icon">✓</span>
                    <span>정답입니다!</span>
                </div>
                <p class="feedback-explanation">${question.explanation}</p>
            `;
        } else {
            feedback.innerHTML = `
                <div class="feedback-message wrong-feedback">
                    <span class="feedback-icon">✗</span>
                    <span>오답입니다</span>
                </div>
                <p class="feedback-explanation">${question.explanation}</p>
            `;
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-primary next-btn';
        nextBtn.textContent = '다음 문제 →';
        nextBtn.onclick = () => this.nextQuestion();
        feedback.appendChild(nextBtn);
    },

    nextQuestion() {
        const questions = this.getCategoryQuestions(this.state.currentCategory);
        this.state.currentIndex++;

        if (this.state.currentIndex >= questions.length) {
            this.showCategoryResult();
        } else {
            this.renderQuizScreen();
        }
    },

    showCategoryResult() {
        const totalQuestions = this.state.answers.length;
        const correctAnswers = this.state.answers.filter(a => a.isCorrect).length;
        const wrongAnswers = totalQuestions - correctAnswers;
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);

        this.state.categoryScores[this.state.currentCategory] = this.state.score;
        this.state.totalScore += this.state.score;
        this.state.completedCategories.push(this.state.currentCategory);
        this.saveState();

        document.getElementById('cat-result-title').textContent =
            `${this.state.currentCategory} 완료!`;
        document.getElementById('cat-score').textContent =
            `${this.state.score}점 / ${totalQuestions * 10}점`;
        document.getElementById('correct-count').textContent = correctAnswers;
        document.getElementById('wrong-count').textContent = wrongAnswers;
        document.getElementById('cat-result-message').textContent =
            this.getResultMessage(percentage);

        const actions = document.getElementById('cat-result-actions');

        if (this.state.completedCategories.length >= 4) {
            actions.innerHTML = `
                <button class="btn btn-primary" onclick="router.showFinalResult()">최종 결과 보기 →</button>
            `;
        } else {
            const nextCat = this.categories.find(c => !this.state.completedCategories.includes(c));
            actions.innerHTML = `
                <button class="btn btn-primary" onclick="router.navigate('quiz', { category: '${nextCat}' })">
                    다음: ${nextCat} →
                </button>
                <button class="btn btn-secondary" onclick="router.navigate('category')">카테고리 선택</button>
            `;
        }

        this.state.currentScreen = 'cat-result';
        this.showScreen('cat-result');
    },

    getGrade(score) {
        if (score >= 360) return { name: '퀴즈 마스터', icon: '🏆', class: 'grade-master' };
        if (score >= 280) return { name: '지식인', icon: '🥇', class: 'grade-expert' };
        if (score >= 200) return { name: '도전자', icon: '🥈', class: 'grade-challenger' };
        if (score >= 120) return { name: '학습자', icon: '🥉', class: 'grade-learner' };
        return { name: '입문자', icon: '📚', class: 'grade-beginner' };
    },

    showFinalResult() {
        const totalCorrect = this.state.categoryScores;
        const totalEarned = Object.values(totalCorrect).reduce((a, b) => a + b, 0);
        const percentage = Math.round((totalEarned / 400) * 100);
        const grade = this.getGrade(totalEarned);

        this.state.finalScore = totalEarned;

        document.getElementById('grade-badge').innerHTML = `
            <span class="grade-icon">${grade.icon}</span>
            <span class="grade-name">${grade.name}</span>
        `;
        document.getElementById('result-score').textContent = totalEarned;
        document.getElementById('result-percentage').textContent = `정답률 ${percentage}%`;
        document.getElementById('result-message').textContent = this.getResultMessage(percentage);

        const categoryIcons = { '한국사': '🏛️', '과학': '🔬', '지리': '🌍', '일반상식': '💡' };
        const barsContainer = document.getElementById('category-bars');

        barsContainer.innerHTML = this.categories.map(cat => {
            const score = totalCorrect[cat] || 0;
            const percent = (score / 100) * 100;
            return `
                <div class="category-bar-item">
                    <div class="bar-label">
                        <span>${categoryIcons[cat]} ${cat}</span>
                        <span>${score}점</span>
                    </div>
                    <div class="bar-track">
                        <div class="bar-fill" style="width: ${percent}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('nickname-section').style.display = 'block';
        document.getElementById('nickname-input').value = '';

        this.state.currentScreen = 'result';
        this.showScreen('result');
    },

    registerScore() {
        const nicknameInput = document.getElementById('nickname-input');
        const nickname = nicknameInput.value.trim();

        if (!nickname) {
            nicknameInput.classList.add('shake');
            setTimeout(() => nicknameInput.classList.remove('shake'), 500);
            return;
        }

        this.saveToLeaderboard(this.state.finalScore, nickname);
        document.getElementById('nickname-section').style.display = 'none';
        this.renderLeaderboard();
    },

    startNewGame() {
        this.state.score = 0;
        this.state.categoryScores = {};
        this.state.completedCategories = [];
        this.navigate('category');
    },

    getResultMessage(percentage) {
        if (percentage >= 90) return '대단해요! 당신은 상식왕!';
        if (percentage >= 70) return '잘했어요! 훌륭해요!';
        if (percentage >= 50) return '괜찮아요! 조금만 더的努力!';
        return '더 공부해볼까요?';
    },

    saveToLeaderboard(score, nickname) {
        let leaderboard = [];
        const saved = localStorage.getItem('quizLeaderboard');
        if (saved) {
            leaderboard = JSON.parse(saved);
        }

        const entry = {
            nickname,
            score,
            grade: this.getGrade(score).name,
            date: new Date().toLocaleDateString('ko-KR')
        };

        leaderboard.push(entry);
        leaderboard.sort((a, b) => b.score - a.score);
        leaderboard = leaderboard.slice(0, 10);

        localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
    },

    renderLeaderboard() {
        const list = document.getElementById('leaderboard-list');

        let leaderboard = [];
        const saved = localStorage.getItem('quizLeaderboard');
        if (saved) {
            leaderboard = JSON.parse(saved);
        }

        if (leaderboard.length === 0) {
            list.innerHTML = '<div class="empty-message">아직 기록이 없어요.<br>첫 게임을 해보세요!</div>';
            return;
        }

        list.innerHTML = leaderboard.map((entry, index) => {
            const gradeIcon = this.getGrade(entry.score).icon;
            return `
                <div class="table-row ${index < 3 ? 'top-rank' : ''}">
                    <span class="col-rank">
                        ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                    </span>
                    <span class="col-name">${entry.nickname}</span>
                    <span class="col-score">${entry.score}점</span>
                    <span class="col-grade">
                        <span class="grade-tag">${gradeIcon} ${entry.grade}</span>
                    </span>
                </div>
            `;
        }).join('');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    router.init();
});

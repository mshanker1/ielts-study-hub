// Global State
let currentExam = 'ielts'; // 'ielts' or 'celpip'
let currentVocabCategory = 'academic';
let currentCardIndex = 0;
let masteredWords = new Set();
let practiceScores = [];
let studyPlan = null;

// Initialize app on load
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    setupNavigation();
    loadResources();
    loadVocabulary();
    updateProgress();
    setMinDate();
});

// Exam Selection
function selectExam(examType) {
    currentExam = examType;
    saveToLocalStorage();

    // Update UI
    document.querySelectorAll('.exam-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.exam-btn').classList.add('active');

    // Update exam name in header
    const examName = examType === 'ielts' ? 'IELTS' : 'CELPIP';
    document.getElementById('exam-name').textContent = examName;

    // Update vocabulary subtitle
    const vocabSubtitle = document.querySelector('#vocabulary .subtitle');
    if (vocabSubtitle) {
        vocabSubtitle.textContent = `Master essential ${examName} vocabulary with interactive flashcards`;
    }

    // Show/hide Canadian English option for CELPIP
    const canadianOption = document.querySelector('.celpip-only');
    if (canadianOption) {
        canadianOption.style.display = examType === 'celpip' ? 'block' : 'none';
    }

    // Reset vocab category if Canadian is selected and switching to IELTS
    if (examType === 'ielts' && currentVocabCategory === 'canadian') {
        currentVocabCategory = 'academic';
        document.getElementById('vocabCategory').value = 'academic';
    }

    // Reload resources and vocabulary for new exam
    loadResources();
    loadVocabulary();
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
        }
    });
}

// Study Plan Generator
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const testDateInput = document.getElementById('testDate');
    if (testDateInput) {
        testDateInput.min = today;
    }
}

function generateStudyPlan() {
    const testDate = document.getElementById('testDate').value;
    const currentLevel = document.getElementById('currentLevel').value;
    const targetScore = document.getElementById('targetScore').value;
    const studyHours = document.getElementById('studyHours').value;

    if (!testDate) {
        alert('Please select your test date');
        return;
    }

    const today = new Date();
    const test = new Date(testDate);
    const daysUntilTest = Math.ceil((test - today) / (1000 * 60 * 60 * 24));

    if (daysUntilTest < 0) {
        alert('Test date must be in the future');
        return;
    }

    const weeks = Math.ceil(daysUntilTest / 7);
    const plan = createStudyPlan(weeks, currentLevel, targetScore, studyHours, daysUntilTest);

    studyPlan = plan;
    saveToLocalStorage();
    displayStudyPlan(plan, daysUntilTest);
}

function createStudyPlan(weeks, level, target, hours, days) {
    const plan = {
        totalWeeks: weeks,
        daysUntilTest: days,
        currentLevel: level,
        targetScore: target,
        dailyHours: hours,
        exam: currentExam,
        weeks: []
    };

    const ieltsFocusAreas = {
        beginner: ['Basic vocabulary', 'Simple grammar', 'Reading practice', 'Listening comprehension'],
        intermediate: ['Advanced vocabulary', 'Complex grammar', 'Writing Task 1 & 2', 'Speaking fluency'],
        advanced: ['Idioms and collocations', 'Academic writing', 'Advanced reading strategies', 'Pronunciation refinement']
    };

    const celpipFocusAreas = {
        beginner: ['Basic Canadian English', 'Email writing basics', 'Listening to accents', 'Speaking practice'],
        intermediate: ['Canadian idioms', 'Survey responses', 'Comprehension strategies', 'Fluency development'],
        advanced: ['Advanced vocabulary', 'Complex email scenarios', 'Inference skills', 'Natural pronunciation']
    };

    const focusAreas = currentExam === 'ielts' ? ieltsFocusAreas : celpipFocusAreas;
    const weeklyFocus = focusAreas[level];

    for (let i = 1; i <= Math.min(weeks, 12); i++) {
        const weekPlan = {
            weekNumber: i,
            focus: weeklyFocus[i % weeklyFocus.length],
            days: []
        };

        // Plan for each day of the week
        const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        for (let day = 0; day < 7; day++) {
            const dayPlan = {
                day: daysOfWeek[day],
                tasks: generateDailyTasks(day, i, hours, level, weeks)
            };
            weekPlan.days.push(dayPlan);
        }

        plan.weeks.push(weekPlan);
    }

    return plan;
}

function generateDailyTasks(dayOfWeek, weekNumber, hours, level, totalWeeks) {
    const tasks = [];
    const hoursNum = parseInt(hours);

    // Determine if it's review week (last 2 weeks)
    const isReviewWeek = weekNumber > totalWeeks - 2;

    if (dayOfWeek < 5) { // Monday to Friday
        if (hoursNum >= 2) {
            tasks.push('Vocabulary practice: 30 new words (30 min)');
            tasks.push('Reading: Complete 1 passage with questions (40 min)');
            tasks.push('Listening: Practice 1 section (30 min)');
            if (hoursNum >= 3) {
                tasks.push('Writing: Practice Task 1 OR Task 2 (60 min)');
            }
        } else {
            tasks.push('Vocabulary review: 20 words (20 min)');
            tasks.push('Reading OR Listening practice (40 min)');
            tasks.push('Grammar exercises (20 min)');
        }
    } else if (dayOfWeek === 5) { // Saturday
        if (isReviewWeek) {
            tasks.push('Full Practice Test: Reading (60 min)');
            tasks.push('Full Practice Test: Listening (30 min)');
            tasks.push('Full Practice Test: Writing (60 min)');
        } else {
            tasks.push('Writing Task 1: Letter writing (60 min)');
            tasks.push('Writing Task 2: Essay writing (60 min)');
            tasks.push('Review and correct errors (30 min)');
        }
    } else { // Sunday
        tasks.push('Review vocabulary from the week (30 min)');
        tasks.push('Watch English videos/podcasts (30 min)');
        tasks.push('Speaking practice: Record yourself (20 min)');
        tasks.push('Light review and relaxation');
    }

    return tasks;
}

function displayStudyPlan(plan, days) {
    const output = document.getElementById('planOutput');

    let html = `
        <div class="plan-summary">
            <h3>Your Personalized Study Plan</h3>
            <p><strong>Days until test:</strong> ${days} days (${plan.totalWeeks} weeks)</p>
            <p><strong>Current Level:</strong> ${plan.currentLevel.charAt(0).toUpperCase() + plan.currentLevel.slice(1)}</p>
            <p><strong>Target Score:</strong> Band ${plan.targetScore}</p>
            <p><strong>Daily Study Time:</strong> ${plan.dailyHours} hours</p>
        </div>
    `;

    plan.weeks.forEach(week => {
        html += `
            <div class="plan-week">
                <h3>Week ${week.weekNumber} - Focus: ${week.focus}</h3>
        `;

        week.days.forEach(day => {
            html += `
                <div class="plan-day">
                    <h4>${day.day}</h4>
                    <ul>
            `;
            day.tasks.forEach(task => {
                html += `<li>${task}</li>`;
            });
            html += `
                    </ul>
                </div>
            `;
        });

        html += `</div>`;
    });

    html += `
        <div class="plan-tips">
            <h3>Study Tips</h3>
            <ul>
                <li>Stick to your schedule but be flexible if needed</li>
                <li>Take regular breaks during study sessions</li>
                <li>Focus on your weak areas but don't neglect your strengths</li>
                <li>Practice under timed conditions regularly</li>
                <li>Review mistakes and learn from them</li>
                <li>Take full practice tests weekly to track progress</li>
            </ul>
        </div>
    `;

    output.innerHTML = html;
}

// Resources Section
function loadResources() {
    loadResourceCategory('reading');
    loadResourceCategory('listening');
    loadResourceCategory('writing');
    loadResourceCategory('speaking');
}

function loadResourceCategory(category) {
    const container = document.getElementById(category + 'Resources');
    if (!container) return;

    // Select the correct resource database based on current exam
    const resources = currentExam === 'ielts' ? ieltsResources : celpipResources;

    let html = '';
    resources[category].forEach(resource => {
        html += `
            <div class="resource-item">
                <h4>${resource.title}</h4>
                <p>${resource.description}</p>
                <a href="${resource.url}" target="_blank" rel="noopener noreferrer">Visit Resource →</a>
            </div>
        `;
    });

    container.innerHTML = html;
}

function showResourceTab(category) {
    // Hide all resource contents
    document.querySelectorAll('.resource-content').forEach(content => {
        content.classList.remove('active');
    });

    // Show selected content
    document.getElementById(category).classList.add('active');

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Vocabulary Builder
function loadVocabulary() {
    currentVocabCategory = document.getElementById('vocabCategory').value;
    currentCardIndex = 0;
    updateVocabCard();
}

function updateVocabCard() {
    // Select the correct vocabulary database based on current exam
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const words = vocabData[currentVocabCategory];
    if (!words || words.length === 0) return;

    const card = words[currentCardIndex];
    const totalCards = words.length;

    document.getElementById('vocabWord').textContent = card.word;
    document.getElementById('vocabDefinition').textContent = card.definition;
    document.getElementById('vocabExample').textContent = card.example;
    document.getElementById('cardNumber').textContent = currentCardIndex + 1;
    document.getElementById('totalCards').textContent = totalCards;

    // Reset flip
    document.getElementById('flashcardInner').classList.remove('flipped');

    updateMasteredCount();
}

function flipCard() {
    document.getElementById('flashcardInner').classList.toggle('flipped');
}

function nextCard() {
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const words = vocabData[currentVocabCategory];
    currentCardIndex = (currentCardIndex + 1) % words.length;
    updateVocabCard();
}

function previousCard() {
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const words = vocabData[currentVocabCategory];
    currentCardIndex = (currentCardIndex - 1 + words.length) % words.length;
    updateVocabCard();
}

function markMastered() {
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const words = vocabData[currentVocabCategory];
    const currentWord = words[currentCardIndex];
    const wordKey = `${currentExam}-${currentVocabCategory}-${currentWord.word}`;

    masteredWords.add(wordKey);
    saveToLocalStorage();
    updateMasteredCount();

    // Auto-advance to next card
    nextCard();
}

function shuffleCards() {
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const words = vocabData[currentVocabCategory];
    currentCardIndex = Math.floor(Math.random() * words.length);
    updateVocabCard();
}

function updateMasteredCount() {
    const vocabData = currentExam === 'ielts' ? vocabularyData : celpipVocabularyData;
    const categoryWords = vocabData[currentVocabCategory];
    let categoryMastered = 0;

    categoryWords.forEach(word => {
        const wordKey = `${currentExam}-${currentVocabCategory}-${word.word}`;
        if (masteredWords.has(wordKey)) {
            categoryMastered++;
        }
    });

    document.getElementById('masteredCount').textContent = categoryMastered;
}

// Progress Tracking
function updateProgress() {
    // Update study streak (simplified - just showing days with recorded activity)
    const streak = calculateStreak();
    document.getElementById('studyStreak').textContent = streak;

    // Update total hours (simplified calculation)
    const totalHours = practiceScores.length * 2; // Estimate 2 hours per practice test
    document.getElementById('totalHours').textContent = totalHours;

    // Update vocabulary mastered
    document.getElementById('vocabMastered').textContent = masteredWords.size;

    // Display score history
    displayScoreHistory();
}

function calculateStreak() {
    if (practiceScores.length === 0) return 0;

    // Sort scores by date
    const sortedScores = [...practiceScores].sort((a, b) => new Date(b.date) - new Date(a.date));

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (let score of sortedScores) {
        const scoreDate = new Date(score.date);
        scoreDate.setHours(0, 0, 0, 0);

        const daysDiff = Math.floor((currentDate - scoreDate) / (1000 * 60 * 60 * 24));

        if (daysDiff === streak) {
            streak++;
            currentDate = scoreDate;
        } else if (daysDiff > streak) {
            break;
        }
    }

    return streak;
}

function showScoreForm() {
    document.getElementById('scoreForm').style.display = 'block';
    // Set today's date as default
    document.getElementById('scoreDate').value = new Date().toISOString().split('T')[0];
}

function hideScoreForm() {
    document.getElementById('scoreForm').style.display = 'none';
}

function saveScore() {
    const date = document.getElementById('scoreDate').value;
    const reading = parseFloat(document.getElementById('readingScore').value);
    const listening = parseFloat(document.getElementById('listeningScore').value);
    const writing = parseFloat(document.getElementById('writingScore').value);
    const speaking = parseFloat(document.getElementById('speakingScore').value);

    if (!date || isNaN(reading) || isNaN(listening) || isNaN(writing) || isNaN(speaking)) {
        alert('Please fill in all scores');
        return;
    }

    const overall = ((reading + listening + writing + speaking) / 4).toFixed(1);

    const scoreEntry = {
        date,
        reading,
        listening,
        writing,
        speaking,
        overall: parseFloat(overall)
    };

    practiceScores.push(scoreEntry);
    saveToLocalStorage();
    updateProgress();
    hideScoreForm();

    // Clear form
    document.getElementById('readingScore').value = '';
    document.getElementById('listeningScore').value = '';
    document.getElementById('writingScore').value = '';
    document.getElementById('speakingScore').value = '';
}

function displayScoreHistory() {
    const container = document.getElementById('scoreHistory');

    if (practiceScores.length === 0) {
        container.innerHTML = '<p>No practice scores recorded yet. Take a practice test and record your scores!</p>';
        return;
    }

    // Sort by date (newest first)
    const sortedScores = [...practiceScores].sort((a, b) => new Date(b.date) - new Date(a.date));

    let html = '';
    sortedScores.forEach(score => {
        html += `
            <div class="score-entry">
                <h4>Practice Test - ${new Date(score.date).toLocaleDateString()}</h4>
                <div class="score-grid">
                    <div class="score-item">
                        <span>Reading</span>
                        <strong>${score.reading}</strong>
                    </div>
                    <div class="score-item">
                        <span>Listening</span>
                        <strong>${score.listening}</strong>
                    </div>
                    <div class="score-item">
                        <span>Writing</span>
                        <strong>${score.writing}</strong>
                    </div>
                    <div class="score-item">
                        <span>Speaking</span>
                        <strong>${score.speaking}</strong>
                    </div>
                    <div class="score-item">
                        <span>Overall</span>
                        <strong>${score.overall}</strong>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Local Storage Functions
function saveToLocalStorage() {
    localStorage.setItem('exam_type', currentExam);
    localStorage.setItem('mastered_words', JSON.stringify([...masteredWords]));
    localStorage.setItem('practice_scores', JSON.stringify(practiceScores));
    localStorage.setItem('study_plan', JSON.stringify(studyPlan));
}

function loadFromLocalStorage() {
    // Load exam type
    const savedExam = localStorage.getItem('exam_type');
    if (savedExam) {
        currentExam = savedExam;
        // Update UI to match saved exam
        const examName = currentExam === 'ielts' ? 'IELTS' : 'CELPIP';
        document.getElementById('exam-name').textContent = examName;

        // Update active exam button
        document.querySelectorAll('.exam-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`.exam-btn[onclick*="${currentExam}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Show/hide Canadian English option
        const canadianOption = document.querySelector('.celpip-only');
        if (canadianOption) {
            canadianOption.style.display = currentExam === 'celpip' ? 'block' : 'none';
        }
    }

    // Load mastered words
    const savedWords = localStorage.getItem('mastered_words');
    if (savedWords) {
        masteredWords = new Set(JSON.parse(savedWords));
    }

    // Load practice scores
    const savedScores = localStorage.getItem('practice_scores');
    if (savedScores) {
        practiceScores = JSON.parse(savedScores);
    }

    // Load study plan
    const savedPlan = localStorage.getItem('study_plan');
    if (savedPlan) {
        studyPlan = JSON.parse(savedPlan);
        if (studyPlan) {
            displayStudyPlan(studyPlan, studyPlan.daysUntilTest);
        }
    }
}

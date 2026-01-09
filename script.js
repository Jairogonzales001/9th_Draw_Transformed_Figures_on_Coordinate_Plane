// Draw Transformed Figures on Coordinate Plane
// Standard: MA.912.GR.2.5

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 20;

// Correct answers for independent practice
// Answer key:
// 1: 'correct' - (3,5) translated 2 right, 4 down = (5,1)
// 2: 'correct' - (-2,6) reflected over x-axis = (-2,-6)
// 3: 'correct' - (4,-3) reflected over y-axis = (-4,-3)
// 4: 'correct' - (1,2) rotated 180° = (-1,-2)
// 5: 'correct' - (5,0) rotated 90° CCW = (0,5)
// 6: 'correct' - (2,3) reflected over y=x = (3,2)
// 7: 'correct' - (-1,4) rotated 90° CW using (y,-x) = (4,1)
// 8: 'correct' - (3,-2) → (3,2) → (-2,2)
// 9: 'correct' - (0,-4) reflected over origin = (0,4)
// 10: 'correct' - (-3,-1) → (3,1) → (5,1)
// 11: 'correct' - (4,-5) → 90°CCW → (5,4) → reflect x-axis → (5,-4)
// 12: 'correct' - (-6,2) → reflect y=x → (2,-6) → translate (-3,+1) → (-1,-5)
// 13: 'correct' - Reverse: if P' is (7,-3) after y-axis reflection, P was (-7,-3)
// 14: 'correct' - (0,5) rotated 90° CW using (y,-x) = (5,0)
// 15: 'correct' - (2,-4) → reflect x → (2,4) → rotate 180° → (-2,-4) → +1 right → (-1,-4)
// 16: 'correct' - (-3,3) → reflect y=x → (3,-3) which is in Quadrant IV
// 17: 'correct' - Reverse: T'(1,3) came from T(-3,5) after +4 right, -2 down
// 18: 'correct' - (5,5) on y=x stays at (5,5) when reflected over y=x
// 19: 'correct' - (-2,6) rotated 270° CCW = 90° CW = (6,2)
// 20: 'correct' - (4,1) → 90°CCW → (-1,4) → reflect y-axis → (1,4) → -2 down → (1,2)
const independentAnswers = {
    1: 'correct',
    2: 'correct',
    3: 'correct',
    4: 'correct',
    5: 'correct',
    6: 'correct',
    7: 'correct',
    8: 'correct',
    9: 'correct',
    10: 'correct',
    11: 'correct',
    12: 'correct',
    13: 'correct',
    14: 'correct',
    15: 'correct',
    16: 'correct',
    17: 'correct',
    18: 'correct',
    19: 'correct',
    20: 'correct'
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "A(3,5) translated 2 right, 4 down",
    2: "B(-2,6) reflected over x-axis",
    3: "C(4,-3) reflected over y-axis",
    4: "D(1,2) rotated 180° about origin",
    5: "E(5,0) rotated 90° CCW about origin",
    6: "F(2,3) reflected over y = x",
    7: "G(-1,4) rotated 90° CW about origin",
    8: "H(3,-2) reflected over x-axis, then translated 5 left",
    9: "J(0,-4) reflected over origin",
    10: "K(-3,-1) rotated 180°, then translated 2 right",
    11: "L(4,-5) rotated 90° CCW, then reflected over x-axis",
    12: "M(-6,2) reflected over y=x, then translated 3 left, 1 up",
    13: "Find original P if P'(7,-3) after y-axis reflection",
    14: "Q(0,5) rotated 90° CW about origin",
    15: "R(2,-4) reflect x-axis, rotate 180°, translate 1 right",
    16: "S(-3,3) reflected over y=x - find quadrant",
    17: "Find original T if T'(1,3) after translate 4 right, 2 down",
    18: "U(5,5) on line y=x, reflected over y=x",
    19: "V(-2,6) rotated 270° CCW about origin",
    20: "W(4,1) rotate 90° CCW, reflect y-axis, translate 2 down"
};

// Answer labels for printing
const answerLabels = {
    1: { wrong1: '(1, 9)', correct: '(5, 1)', wrong2: '(5, 9)' },
    2: { wrong1: '(2, 6)', correct: '(-2, -6)', wrong2: '(2, -6)' },
    3: { correct: '(-4, -3)', wrong1: '(4, 3)', wrong2: '(-4, 3)' },
    4: { wrong1: '(2, 1)', wrong2: '(-2, -1)', correct: '(-1, -2)' },
    5: { correct: '(0, 5)', wrong1: '(0, -5)', wrong2: '(-5, 0)' },
    6: { wrong1: '(-2, -3)', correct: '(3, 2)', wrong2: '(-3, -2)' },
    7: { correct: '(4, 1)', wrong1: '(-4, -1)', wrong2: '(-4, 1)' },
    8: { wrong1: '(8, 2)', wrong2: '(-2, -2)', correct: '(-2, 2)' },
    9: { correct: '(0, 4)', wrong1: '(4, 0)', wrong2: '(-4, 0)' },
    10: { wrong1: '(1, 1)', correct: '(5, 1)', wrong2: '(3, -1)' },
    11: { wrong1: '(5, 4)', correct: '(5, -4)', wrong2: '(-5, -4)' },
    12: { wrong1: '(5, -5)', wrong2: '(-1, -7)', correct: '(-1, -5)' },
    13: { correct: '(-7, -3)', wrong1: '(7, 3)', wrong2: '(-7, 3)' },
    14: { correct: '(5, 0)', wrong1: '(-5, 0)', wrong2: '(0, -5)' },
    15: { wrong1: '(-3, -4)', correct: '(-1, -4)', wrong2: '(3, 4)' },
    16: { wrong1: 'Quadrant II', wrong2: 'Quadrant III', correct: 'Quadrant IV' },
    17: { wrong1: '(5, 1)', correct: '(-3, 5)', wrong2: '(-3, 1)' },
    18: { wrong1: '(-5, -5)', correct: '(5, 5)', wrong2: '(5, -5)' },
    19: { wrong1: '(-6, -2)', correct: '(6, 2)', wrong2: '(-6, 2)' },
    20: { wrong1: '(-1, 2)', wrong2: '(1, 4)', correct: '(1, 2)' }
};

// Track student answers for printing
let studentAnswers = {};

// Track which independent problems have been answered
let answeredProblems = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: Single Translation ==========
function checkStep1Ex1(answer) {
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'sub4') {
        result.textContent = 'Correct! Left means subtract from x.';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Moving LEFT means SUBTRACTING from x!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex1(answer) {
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! A(2,3) → A\'(2-4, 3-2) = A\'(-2, 1)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Remember: left 4 (subtract 4 from x) and down 2 (subtract 2 from y)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 2: Reflection over x-axis ==========
function checkStep1Ex2(answer) {
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'y') {
        result.textContent = 'Correct! (x, y) → (x, -y)';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Over x-axis: the y-coordinate changes sign!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex2(answer) {
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! P(1, 2) → P\'(1, -2)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Only negate the y-coordinate: (1, 2) → (1, -2)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 3: Rotation 90° CCW ==========
function checkStep1Ex3(answer) {
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === '-1') {
        result.textContent = 'Correct! -y = -(1) = -1';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = '-y means the negative of y. If y = 1, then -y = -1';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex3(answer) {
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (3, 1) → (-1, 3)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Use (x,y) → (-y, x): (3, 1) → (-1, 3)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 4: Sequence of Transformations ==========
function checkStep1Ex4(answer) {
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! Reflection over y-axis: (x,y) → (-x, y)';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Over y-axis: negate x-coordinate. (2,4) → (-2, 4)';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex4(answer) {
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (-2, 4) + (0, 3) = (-2, 7)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Translate up 3: add 3 to y. (-2, 4+3) = (-2, 7)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 5: 90° Clockwise Rotation ==========
function checkStep1Ex5(answer) {
    const result = document.getElementById('ex5-result1');
    const step1 = document.getElementById('ex5-step1');
    const step2 = document.getElementById('ex5-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === '2') {
        result.textContent = 'Correct! The new x is the old y, which is 2.';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'For (x, y) → (y, -x), the new x-coordinate equals the old y-coordinate.';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex5(answer) {
    const result = document.getElementById('ex5-result2');
    const step2 = document.getElementById('ex5-step2');
    const step3 = document.getElementById('ex5-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (-3, 2) → (2, 3)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Use (x,y) → (y, -x): (-3, 2) → (2, -(-3)) = (2, 3)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 6: 180° Rotation ==========
function checkStep1Ex6(answer) {
    const result = document.getElementById('ex6-result1');
    const step1 = document.getElementById('ex6-step1');
    const step2 = document.getElementById('ex6-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === '-4') {
        result.textContent = 'Correct! -x = -(4) = -4';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = '-x means the negative of x. If x = 4, then -x = -4';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex6(answer) {
    const result = document.getElementById('ex6-result2');
    const step2 = document.getElementById('ex6-step2');
    const step3 = document.getElementById('ex6-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (4, -1) → (-4, 1)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Use (x,y) → (-x, -y): (4, -1) → (-4, -(-1)) = (-4, 1)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 7: Reverse Transformation ==========
function checkStep1Ex7(answer) {
    const result = document.getElementById('ex7-result1');
    const step1 = document.getElementById('ex7-step1');
    const step2 = document.getElementById('ex7-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'subtract') {
        result.textContent = 'Correct! To reverse "add 3", we subtract 3.';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'To undo an operation, do the opposite! Adding → Subtracting';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex7(answer) {
    const result = document.getElementById('ex7-result2');
    const step2 = document.getElementById('ex7-step2');
    const step3 = document.getElementById('ex7-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! Q\'(2, -1) → Q(2-3, -1+5) = Q(-1, 4)';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Reverse: subtract 3 from x (undo right), add 5 to y (undo down)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 8: Triple Transformation ==========
function checkStep1Ex8(answer) {
    const result = document.getElementById('ex8-result1');
    const step1 = document.getElementById('ex8-step1');
    const step2 = document.getElementById('ex8-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (1, 3) → (-3, 1) using 90° CCW';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Use (x,y) → (-y, x): (1, 3) → (-3, 1)';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex8(answer) {
    const result = document.getElementById('ex8-result2');
    const step2 = document.getElementById('ex8-step2');
    const step3 = document.getElementById('ex8-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (-3, 1) → (-3, -1) after x-axis reflection';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Reflect over x-axis: negate y. (-3, 1) → (-3, -1)';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep3Ex8(answer) {
    const result = document.getElementById('ex8-result3');
    const step3 = document.getElementById('ex8-step3');
    const step4 = document.getElementById('ex8-step4');

    step3.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        result.textContent = 'Correct! (-3, -1) → (-1, -1) after translating 2 right';
        result.className = 'result-badge correct';
        step3.classList.add('completed');
        step3.classList.remove('active');
        step4.classList.remove('hidden');
        step4.classList.add('visible', 'active');
    } else {
        result.textContent = 'Translate 2 right: add 2 to x. (-3+2, -1) = (-1, -1)';
        result.className = 'result-badge incorrect';
        step3.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 8) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum, answer) {
    // Prevent answering twice
    if (answeredProblems[problemNum]) return;
    answeredProblems[problemNum] = true;

    const result = document.getElementById(`ind${problemNum}-result`);
    const correctAnswer = independentAnswers[problemNum];

    // Disable buttons for this problem
    const problemDiv = result.closest('.independent-problem');
    problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    studentAnswers[problemNum] = {
        answer: answerLabels[problemNum][answer],
        correct: answer === correctAnswer,
        correctAnswer: answerLabels[problemNum][correctAnswer]
    };

    if (answer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#16a34a';
        independentScore++;
    } else {
        result.textContent = `✗ Correct: ${answerLabels[problemNum]['correct']}`;
        result.style.color = '#dc2626';
    }

    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const overallScore = 8 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/28`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const overallScore = 8 + independentScore;
    const percentage = Math.round((overallScore / 28) * 100);

    document.getElementById('printFinalScore').textContent = `${overallScore}/28`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};
    answeredProblems = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 8; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        if (exercise) {
            exercise.style.display = i === 1 ? 'block' : 'none';
        }

        // Reset steps (up to 4 steps for exercise 8)
        for (let j = 1; j <= 4; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
                // Re-enable buttons
                step.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
            }
        }

        // Reset result badges
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        const result3 = document.getElementById(`ex${i}-result3`);
        if (result1) { result1.textContent = ''; result1.className = 'result-badge'; }
        if (result2) { result2.textContent = ''; result2.className = 'result-badge'; }
        if (result3) { result3.textContent = ''; result3.className = 'result-badge'; }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const result = document.getElementById(`ind${i}-result`);
        const problemDiv = result.closest('.independent-problem');

        result.textContent = '';
        problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

const questions = [
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false },
        ],
    },
    {
        question: "Which language is mainly used to style web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false },
        ],
    },
    {
        question: "What does CPU stand for?",
        answers: [
            { text: "Central Processing Unit", correct: true },
            { text: "Computer Power Unit", correct: false },
            { text: "Central Program Utility", correct: false },
            { text: "Control Processing User", correct: false },
        ],
    },
    {
        question: "Which data structure follows LIFO?",
        answers: [
            { text: "Queue", correct: false },
            { text: "Array", correct: false },
            { text: "Stack", correct: true },
            { text: "Graph", correct: false },
        ],
    },
    {
        question: "Which company developed JavaScript?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Netscape", correct: true },
            { text: "Google", correct: false },
            { text: "Oracle", correct: false },
        ],
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<a>", correct: true },
            { text: "<href>", correct: false },
            { text: "<url>", correct: false },
        ],
    },
    {
        question: "Which of these is not a programming language?",
        answers: [
            { text: "Python", correct: false },
            { text: "JavaScript", correct: false },
            { text: "HTML", correct: true },
            { text: "C++", correct: false },
        ],
    },
    {
        question: "Which method adds an element at the end of a JavaScript array?",
        answers: [
            { text: "push()", correct: true },
            { text: "pop()", correct: false },
            { text: "shift()", correct: false },
            { text: "slice()", correct: false },
        ],
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answers: [
            { text: "var", correct: false },
            { text: "let", correct: false },
            { text: "const", correct: true },
            { text: "static", correct: false },
        ],
    },
    {
        question: "What is the full form of HTML?",
        answers: [
            { text: "HyperText Markup Language", correct: true },
            { text: "HighText Machine Language", correct: false },
            { text: "HyperTool Markup Language", correct: false },
            { text: "HomeText Markup Language", correct: false },
        ],
    },
    {
        question: "Which protocol is used to transfer web pages?",
        answers: [
            { text: "FTP", correct: false },
            { text: "HTTP", correct: true },
            { text: "SMTP", correct: false },
            { text: "TCP", correct: false },
        ],
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: [
            { text: "//", correct: true },
            { text: "/* */", correct: false },
            { text: "#", correct: false },
            { text: "<!-- -->", correct: false },
        ],
    },
    {
        question: "Which of these is a NoSQL database?",
        answers: [
            { text: "MySQL", correct: false },
            { text: "PostgreSQL", correct: false },
            { text: "MongoDB", correct: true },
            { text: "SQLite", correct: false },
        ],
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "font-color", correct: false },
            { text: "text-style", correct: false },
            { text: "color", correct: true },
            { text: "background", correct: false },
        ],
    },
    {
        question: "Which command is used to initialize a Git repository?",
        answers: [
            { text: "git start", correct: false },
            { text: "git init", correct: true },
            { text: "git create", correct: false },
            { text: "git new", correct: false },
        ],
    },
    {
        question: "What does API stand for?",
        answers: [
            { text: "Application Programming Interface", correct: true },
            { text: "Advanced Program Input", correct: false },
            { text: "Application Process Internet", correct: false },
            { text: "Applied Programming Index", correct: false },
        ],
    },
    {
        question: "Which HTTP method is commonly used to create new data?",
        answers: [
            { text: "GET", correct: false },
            { text: "POST", correct: true },
            { text: "DELETE", correct: false },
            { text: "PATCH", correct: false },
        ],
    },
    {
        question: "Which React hook is used to manage state?",
        answers: [
            { text: "useEffect", correct: false },
            { text: "useState", correct: true },
            { text: "useRoute", correct: false },
            { text: "useFetch", correct: false },
        ],
    },
    {
        question: "Which operator is used for strict equality in JavaScript?",
        answers: [
            { text: "==", correct: false },
            { text: "=", correct: false },
            { text: "===", correct: true },
            { text: "!=", correct: false },
        ],
    },
    {
        question: "Which of these is used to make a website responsive?",
        answers: [
            { text: "Media Queries", correct: true },
            { text: "Loops", correct: false },
            { text: "Promises", correct: false },
            { text: "Objects", correct: false },
        ],
    },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const questionCount = document.getElementById("question-count");
const scoreText = document.getElementById("score-text");

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

const TOTAL_QUESTIONS_PER_QUIZ = 5;

function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    shuffledQuestions = shuffleArray(questions).slice(0, TOTAL_QUESTIONS_PER_QUIZ);

    nextButton.innerHTML = "Next";
    scoreText.innerHTML = "Score: 0";

    showQuestion();
}

function showQuestion() {
    resetState();

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;

    questionCount.innerHTML = `Question ${questionNo} of ${shuffledQuestions.length}`;
    scoreText.innerHTML = `Score: ${score}`;
    questionElement.innerHTML = currentQuestion.question;

    const shuffledAnswers = shuffleArray(currentQuestion.answers);

    shuffledAnswers.forEach(function (answer) {
        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");
        button.dataset.correct = answer.correct;

        answerButton.appendChild(button);

        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";

    while (answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButton.children).forEach(function (button) {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    scoreText.innerHTML = `Score: ${score}`;
    nextButton.style.display = "block";
}

function showScore() {
    resetState();

    questionCount.innerHTML = "Quiz Completed";
    scoreText.innerHTML = `Final Score: ${score}/${shuffledQuestions.length}`;

    let message = "";

    if (score === shuffledQuestions.length) {
        message = "Excellent! You got a perfect score.";
    } else if (score >= 3) {
        message = "Good job! Keep practicing.";
    } else {
        message = "Nice try! Review and try again.";
    }

    questionElement.innerHTML = `
        You scored ${score} out of ${shuffledQuestions.length}!<br>
        ${message}
    `;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", function () {
    if (currentQuestionIndex < shuffledQuestions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
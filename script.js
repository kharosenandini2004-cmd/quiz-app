const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of the above"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        correct: 3
    }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

loadQuestion();

function loadQuestion() {
    deselectOptions();
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;

    optionsEl.innerHTML = "";
    currentQuiz.options.forEach((option, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <label>
                <input type="radio" name="answer" value="${index}">
                ${option}
            </label>
        `;
        optionsEl.appendChild(li);
    });
}

function getSelected() {
    const answers = document.querySelectorAll("input[name='answer']");
    let selected = null;
    answers.forEach(answer => {
        if (answer.checked) {
            selected = answer.value;
        }
    });
    return selected;
}

function deselectOptions() {
    const answers = document.querySelectorAll("input[name='answer']");
    answers.forEach(answer => answer.checked = false);
}

nextBtn.addEventListener("click", () => {
    const selected = getSelected();

    if (selected === null) {
        alert("Please select an answer!");
        return;
    }

    if (selected == quizData[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.classList.add("hidden");
    optionsEl.classList.add("hidden");
    nextBtn.classList.add("hidden");

    resultEl.classList.remove("hidden");
    scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    questionEl.classList.remove("hidden");
    optionsEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
    resultEl.classList.add("hidden");

    loadQuestion();
}

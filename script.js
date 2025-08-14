const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighText Machine Language", correct: false },
      { text: "Hyper Tool Markup Language", correct: false },
      { text: "HyperText Making Language", correct: false }
    ]
  },
  {
    question: "Which of the following is not a programming language?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: false },
      { text: "MCQ", correct: true },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "What is CSS used for?",
    answers: [
      { text: "Styling HTML content", correct: true },
      { text: "Creating logic", correct: false },
      { text: "Storing data", correct: false },
      { text: "Running programs", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("li");
    button.innerText = answer.text;
    if (answer.correct) {
      button.dataset.correct = true;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    score++;
    selectedBtn.style.backgroundColor = "#00ffd5";
    selectedBtn.style.color = "#0d1b2a";
  } else {
    selectedBtn.style.backgroundColor = "#ff4d4d";
  }

  Array.from(answerButtons.children).forEach(btn => {
    btn.removeEventListener("click", selectAnswer);
    if (btn.dataset.correct === "true") {
      btn.style.borderColor = "#00ffd5";
    }
  });

  nextButton.style.display = "inline-block";
}

function showScore() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.innerText = `You scored ${score} out of ${questions.length}`;
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

startQuiz();

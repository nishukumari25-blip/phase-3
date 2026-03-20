const quiz = [
  {
    question: "What is JavaScript?",
    answers: ["Programming Language", "Styling Language", "Database", "OS"],
    correct: 0
  },
  {
    question: "Which is used for styling?",
    answers: ["HTML", "CSS", "JS", "Python"],
    correct: 1
  },
  {
    question: "Which tag is for heading?",
    answers: ["<p>", "<h1>", "<div>", "<span>"],
    correct: 1
  },
  {
    question: "Which is array method?",
    answers: ["push()", "print()", "write()", "show()"],
    correct: 0
  },
  {
    question: "Which is not language?",
    answers: ["HTML", "CSS", "Car", "Java"],
    correct: 2
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  if (current >= quiz.length) {
    document.querySelector(".quiz-box").innerHTML =
      `<h2>Quiz Finished 🎉</h2>
       <p>Your Score: ${score}/${quiz.length}</p>
       <button onclick="restartQuiz()">Restart</button>`;
    return;
  }

  document.getElementById("question").innerText =
    quiz[current].question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  quiz[current].answers.forEach((ans, index) => {
    const btn = document.createElement("button");
    btn.innerText = ans;
    btn.onclick = () => checkAnswer(index);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(index) {
  if (index === quiz[current].correct) {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
  }
  current++;
  loadQuestion();
}

function nextQuestion() {
  current++;
  loadQuestion();
}

function restartQuiz() {
  current = 0;
  score = 0;
  document.getElementById("score").innerText = "Score: 0";

  document.querySelector(".quiz-box").innerHTML = `
    <p id="question"></p>
    <div id="answers"></div>
    <button class="skip" onclick="nextQuestion()">Skip</button>
  `;

  loadQuestion();
}

loadQuestion();


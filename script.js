let question = document.querySelector(".question");
let options = document.querySelector(".options");
let next = document.querySelector(".next");
let score = document.querySelector(".score");

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS"
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["Python Script", "JQuery", "Django", "NodeJS"],
    answer: "Django"
  },
  {
    question: "Which is used for Connect To Database?",
    options: ["PHP", "HTML", "JS", "All"],
    answer: "PHP"
  },
  {
    question: "Which of the following is a correct JavaScript data type?",
    options: ["Number", "Float", "Character", "All of the above"],
    answer: "Number"
  }
];

let currentQuestion = 0;
let scoreCount = 0;

const loadQuestion = () => {
  question.innerHTML = questions[currentQuestion].question;
  options.innerHTML = "";

  for (let i = 0; i < questions[currentQuestion].options.length; i++) {
    const option = document.createElement("button");
    option.innerHTML = questions[currentQuestion].options[i];
    option.classList.add("option");

    option.addEventListener("click", () => {
      // check correctness
      if (questions[currentQuestion].options[i] === questions[currentQuestion].answer) {
        scoreCount++;
        option.style.backgroundColor = "green";
      } else {
        option.style.backgroundColor = "red";
      }

      // highlight correct answer
      const allOptions = document.querySelectorAll(".option");
      allOptions.forEach(btn => {
        if (btn.innerHTML === questions[currentQuestion].answer) {
          btn.style.backgroundColor = "green";
        }
        btn.disabled = true; // stop multiple clicks
      });

      
      next.disabled = false;
    });

    options.appendChild(option);
  }
};


next.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
    next.disabled = true; // disable until user answers
  } else {
    alert("Quiz finished! Your score: " + scoreCount);
  }
});

loadQuestion();

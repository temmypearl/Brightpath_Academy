//INITIALIZATION
const answers = [
  {
    question1: "<a>",
  },
  {
    question2: "src",
  },
  {
    question3: ["<header>", "<footer>", "<article>"],
  },
  {
    question4: "<ol>",
  },
  {
    question5: "<tr>",
  },
  {
    question6: ["type", "value", "placeholder"],
  },
  {
    question7: "padding",
  },
  {
    question8: "font-size",
  },
  {
    question9: ["absolute", "relative", "fixed"],
  },
  {
    question10: ["px", "em", "cm"],
  },
  {
    question11: "color",
  },
  {
    question12: "font-weight",
  },
  {
    question13: ["let", "var", "const"],
  },
  {
    question14: "console.log",
  },
  {
    question15: ["string", "number", "boolean"],
  },
  {
    question16: ["for", "while", "foreach"],
  },
  {
    question17: ["parseInt", "Number"],
  },
  {
    question18: "===",
  },
];
// const arraysEqualUnordered = (arr1, arr2) => {
//   if (arr1.length !== arr2.length) return false;
//   return arr1.sort().every((val, index) => val === arr2.sort()[index]);
// }
const arraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((val, index) => val === arr2[index]);
}

const questions = document.querySelectorAll(".question");
const nextBtn = document.getElementById("nextBtn");
const prevtBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");
const resultCard = document.getElementById("resultCard");
const feedbackEle = document.getElementById("feedback");

const scoreEle = document.getElementById("score");
const totalQuestions = questions.length;
const questionList = document.getElementById("questionList");
const qIndex = document.getElementById("qIndex");
const timer = document.getElementById("timer");

for (let i = 0; i < totalQuestions; i++) {
  const li = document.createElement("li");
  li.innerText = `Q${i + 1}`;
  li.setAttribute("data-index", i);
  li.addEventListener("click", () => {
    currentQuestionIndex = i;
    showQuestion(currentQuestionIndex);
  });
  questionList.appendChild(li);
}

let currentQuestionIndex = 0;

const showQuestion = (index) => {
  questions.forEach((question, i) => {
    question.classList.toggle("active", i === index);
    listItems = questionList.querySelectorAll("li");
    listItems.forEach((item, j) => {
      item.classList.toggle("active", j === index);
    });

    qIndex.innerText = `Question ${index + 1} of ${totalQuestions}`;
    timer;

    if (index === 0) {
      prevtBtn.style.display = "none";
    } else {
      prevtBtn.style.display = "inline-block";
    }
  });
  if (index === questions.length - 1) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "inline-block";
  }
};

prevtBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion(currentQuestionIndex);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion(currentQuestionIndex);
  }
});

showQuestion(currentQuestionIndex);

questions.forEach((question, index) => {
  const inputs = question.querySelectorAll("input, select");
  inputs.forEach((input) => {
    input.addEventListener("change", () => {
      const listItem = questionList.querySelector(`li[data-index="${index}"]`);
      if (listItem) {
        listItem.classList.add("answered");
      }
    });
  });
});


submitBtn.addEventListener("click", (event) => {
  event.preventDefault();

  totalScore = 0;
  let htmlScore = 0, cssScore = 0, jsScore = 0;
  let htmlTotal = 6, cssTotal = 6, jsTotal = 6;

  for (let z = 0; z < totalQuestions; z++) {
    const question = questions[z];
    const inputType = question.dataset.input;
    const topic = question.dataset.topic; 

    if (inputType === "radio") {
      const selectedEl = question.querySelector(`.ans${z + 1}:checked`);
      if (selectedEl && selectedEl.value == answers[z][`question${z + 1}`]) {
        totalScore++;
        if (topic === "html") htmlScore++;
        if (topic === "css") cssScore++;
        if (topic === "js") jsScore++;
      }
    } 
    else if (inputType === "checkbox") {
      let selectedOptions = [];
      question.querySelectorAll(`.ans${z + 1}:checked`).forEach((opt) =>
        selectedOptions.push(opt.value)
      );

      const correctAnswers = answers[z][`question${z + 1}`];
      if (arraysEqual(selectedOptions, correctAnswers)) {
        totalScore++;
        if (topic === "html") htmlScore++;
        if (topic === "css") cssScore++;
        if (topic === "js") jsScore++;
      }
    } 
    else if (inputType === "select") {
      const selectedEl = question.querySelector(`.ans${z + 1}`);
      if (selectedEl && selectedEl.value == answers[z][`question${z + 1}`]) {
        totalScore++;
        if (topic === "html") htmlScore++;
        if (topic === "css") cssScore++;
        if (topic === "js") jsScore++;
      }
    }
  }

  // clearInterval(timerInterval);

  if (htmlScore < 4 || cssScore < 4 || jsScore < 4 || totalScore < 12) {
    scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
    feedbackEle.innerText = `❌ You failed.
    (HTML: ${htmlScore}/${htmlTotal}, CSS: ${cssScore}/${cssTotal}, JS: ${jsScore}/${jsTotal})`;
    resultCard.style.backgroundColor = "#ccc"; 
    feedbackEle.style.color = "red";
  } 
  else {
    scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
    feedbackEle.innerText = `🎉 You passed!
    (HTML: ${htmlScore}, CSS: ${cssScore}, JS: ${jsScore})`;
    resultCard.style.backgroundColor = "#e0ffe0";
    feedbackEle.style.color = "green";
  }

  resultCard.style.display = "block";
  resultCard.classList.remove("hidden");
  document.getElementById("quizCard").classList.add("hidden");
  document.getElementById("cbtCont").classList.add("hidden");
  document.getElementById("sidebar").classList.add("hidden");
});


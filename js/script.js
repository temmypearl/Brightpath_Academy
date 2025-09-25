/* REGISTER & LOGIN HANDLING */
const emailEle = document.getElementById("email");
const paswordEle = document.getElementById("password");
const registerBtnEle = document.getElementById("register");

const registerNameEle = document.getElementById("registerName");
const registerEmailEle = document.getElementById("registerEmail");
const registerPaswordEle = document.getElementById("registerPassword");
const registerAgeEle = document.getElementById("registerAge");
const signUpBtnEle = document.getElementById("registerBtn");

// SIGN UP (
if (signUpBtnEle) {
  signUpBtnEle.addEventListener("click", (event) => {
    event.preventDefault();

    const registerName = registerNameEle.value;
    const registerEmail = registerEmailEle.value;
    const registerAge = parseInt(registerAgeEle.value);
    const registerPassword = registerPaswordEle.value;

    sessionStorage.setItem("name", registerName);
    sessionStorage.setItem("email", registerEmail);
    sessionStorage.setItem("age", registerAge);
    sessionStorage.setItem("password", registerPassword);

    location.assign("./login.html");
  });
}

// LOGIN
if (registerBtnEle) {
  registerBtnEle.addEventListener("click", (event) => {
    event.preventDefault();
    const email = emailEle.value;
    const password = paswordEle.value;

    const emailStorage = sessionStorage.getItem("email");
    const passwordStorage = sessionStorage.getItem("password");

    if (email === emailStorage && password === passwordStorage) {
      location.assign("./start.html");
    } else {
      alert("Invalid Credentials");
    }
  });
}

/* NAVBAR TOGGLE */
const toggleButton = document.querySelector(".navbar-toggle");
const closeButton = document.querySelector(".navbar-close-toggle");
const nav = document.getElementById("primary-nav");

if (toggleButton && closeButton && nav) {
  toggleButton.addEventListener("click", () => {
    nav.classList.toggle("active");
    toggleButton.style.display = "none";
    closeButton.style.display = "block";
    closeButton.classList.add("active");
  });

  closeButton.addEventListener("click", () => {
    nav.classList.remove("active");
    toggleButton.style.display = "block";
    closeButton.style.display = "none";
  });
}

/* CBT */
const answers = [
  { question1: "<a>" },
  { question2: "src" },
  { question3: ["<header>", "<footer>", "<article>"] },
  { question4: "<ol>" },
  { question5: "<tr>" },
  { question6: ["type", "value", "placeholder"] },
  { question7: "padding" },
  { question8: "font-size" },
  { question9: ["absolute", "relative", "fixed"] },
  { question10: ["px", "em", "cm"] },
  { question11: "color" },
  { question12: "font-weight" },
  { question13: ["let", "var", "const"] },
  { question14: "console.log" },
  { question15: ["string", "number", "boolean"] },
  { question16: ["for", "while", "foreach"] },
  { question17: ["parseInt", "Number"] },
  { question18: "===" },
];

const arraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((val, index) => val === arr2[index]);
};

const questions = document.querySelectorAll(".question");
const nextBtn = document.getElementById("nextBtn");
const prevtBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");
const resultCard = document.getElementById("resultCard");
const feedbackEle = document.getElementById("feedback");
const scoreEle = document.getElementById("score");
const questionList = document.getElementById("questionList");
const qIndex = document.getElementById("qIndex");
const timer = document.getElementById("timer");
const totalQuestions = questions.length;

// sidebar question list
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
    const listItems = questionList.querySelectorAll("li");
    listItems.forEach((item, j) => {
      item.classList.toggle("active", j === index);
    });
    qIndex.innerText = `Question ${index + 1} of ${totalQuestions}`;
  });

  prevtBtn.style.display = index === 0 ? "none" : "inline-block";
  nextBtn.style.display = index === questions.length - 1 ? "none" : "inline-block";
};

if (prevtBtn) {
  prevtBtn.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      showQuestion(currentQuestionIndex);
    }
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
      showQuestion(currentQuestionIndex);
    }
  });
}

showQuestion(currentQuestionIndex);

// Track answered questions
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

// Quiz timer
let timeLeft = 150;
let timerInterval;

const startTimer = () => {
  timerInterval = setInterval(() => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timer.innerText = `Time Left: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitBtn.click();
    }
    timeLeft--;
  }, 1000);
};
startTimer();

const showResult = (totalScore, htmlScore, cssScore, jsScore, totalQuestions, htmlTotal, cssTotal, jsTotal) => {
  clearInterval(timerInterval);
  if (htmlScore < 4 || cssScore < 4 || jsScore < 4 || totalScore < 12) {
    scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
    feedbackEle.innerHTML = `❌ You failed.<br>(HTML: ${htmlScore}/${htmlTotal}, CSS: ${cssScore}/${cssTotal}, JS: ${jsScore}/${jsTotal})`;
    resultCard.style.backgroundColor = "#555";
    feedbackEle.style.color = "red";
  } else {
    scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
    feedbackEle.innerHTML = `🎉 You passed!<br>(HTML: ${htmlScore}/${htmlTotal}, CSS: ${cssScore}/${cssTotal}, JS: ${jsScore}/${jsTotal})`;
    resultCard.style.backgroundColor = "#e0ffe0";
    feedbackEle.style.color = "green";
  }

  resultCard.style.display = "block";
  resultCard.classList.remove("hidden");
  document.getElementById("quizCard").classList.add("hidden");
  document.getElementById("cbtCont").classList.add("hidden");
  document.getElementById("sidebar").classList.add("hidden");
};

const submitQuiz = () => {
  let totalScore = 0, htmlScore = 0, cssScore = 0, jsScore = 0;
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
    } else if (inputType === "checkbox") {
      let selectedOptions = [];
      question.querySelectorAll(`.ans${z + 1}:checked`).forEach((opt) => selectedOptions.push(opt.value));
      const correctAnswers = answers[z][`question${z + 1}`];
      if (arraysEqual(selectedOptions, correctAnswers)) {
        totalScore++;
        if (topic === "html") htmlScore++;
        if (topic === "css") cssScore++;
        if (topic === "js") jsScore++;
      }
    } else if (inputType === "select") {
      const selectedEl = question.querySelector(`.ans${z + 1}`);
      if (selectedEl && selectedEl.value == answers[z][`question${z + 1}`]) {
        totalScore++;
        if (topic === "html") htmlScore++;
        if (topic === "css") cssScore++;
        if (topic === "js") jsScore++;
      }
    }
  }

  showResult(totalScore, htmlScore, cssScore, jsScore, totalQuestions, htmlTotal, cssTotal, jsTotal);
};

if (submitBtn) {
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    submitQuiz();
  });
}

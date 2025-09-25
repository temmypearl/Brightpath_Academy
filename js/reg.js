console.log("We are Live");

const emailEle = document.getElementById("email");
const paswordEle = document.getElementById("password");
const ageEle = document.getElementById("age");
const registerBtnEle = document.getElementById("register");

const registerNameEle = document.getElementById("registerName");
const registerEmailEle = document.getElementById("registerEmail");
const registerPaswordEle = document.getElementById("registerPassword");
const registerAgeEle = document.getElementById("registerAge");
const signUpBtnEle = document.getElementById("registerBtn");

if (signUpBtnEle != null) {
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

if (registerBtnEle != null) {
  registerBtnEle.addEventListener("click", (event) => {
    event.preventDefault();
    const email = emailEle.value;
    const password = paswordEle.value;

    const emailStorage = sessionStorage.getItem("email");
    const passwordStorage = sessionStorage.getItem("password");

    if (
      email == emailStorage &&
      password == passwordStorage
    ) {
      location.assign("./start.html");
    } else {
      alert("Invalid Credentials");
    }
  });
}



// let timeLeft = 150;
// let timerInterval;

// const startTimer = () => {
//   timerInterval = setInterval(() => {
//     let minutes = Math.floor(timeLeft / 60);
//     let seconds = timeLeft % 60;

//     timer.innerText = `Time Left: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

//     if (timeLeft <= 0) {
//       clearInterval(timerInterval);
//       submitBtn.click();
//     }
//     timeLeft--;
//   }, 1000);
// };

// startTimer();

// const showResult = (totalScore, htmlScore, cssScore, jsScore, totalQuestions, htmlTotal, cssTotal, jsTotal) => {
//   clearInterval(timerInterval);

//   if (htmlScore < 4 || cssScore < 4 || jsScore < 4 || totalScore < 12) {
//     scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
//     feedbackEle.innerText = `❌ You failed.
//     (HTML: ${htmlScore}/${htmlTotal},<br> CSS: ${cssScore}/${cssTotal},<br> JS: ${jsScore}/${jsTotal})`;
//     resultCard.style.backgroundColor = "#555";
//     feedbackEle.style.color = "red";
//   } else {
//     scoreEle.innerText = `Score: ${totalScore} / ${totalQuestions}`;
//     feedbackEle.innerText = `🎉 You passed!
//     (HTML: ${htmlScore}/${htmlTotal}, CSS: ${cssScore}/${cssTotal}, JS: ${jsScore}/${jsTotal})`;
//     resultCard.style.backgroundColor = "#e0ffe0";
//     feedbackEle.style.color = "green";
//   }

//   resultCard.style.display = "block";
//   resultCard.classList.remove("hidden");
//   document.getElementById("quizCard").classList.add("hidden");
//   document.getElementById("cbtCont").classList.add("hidden");
//   document.getElementById("sidebar").classList.add("hidden");
// };

// const submitQuiz = () => {
//   let totalScore = 0;
//   let htmlScore = 0, cssScore = 0, jsScore = 0;
//   let htmlTotal = 6, cssTotal = 6, jsTotal = 6;

//   for (let z = 0; z < totalQuestions; z++) {
//     const question = questions[z];
//     const inputType = question.dataset.input;
//     const topic = question.dataset.topic;

//     if (inputType === "radio") {
//       const selectedEl = question.querySelector(`.ans${z + 1}:checked`);
//       if (selectedEl && selectedEl.value == answers[z][`question${z + 1}`]) {
//         totalScore++;
//         if (topic === "html") htmlScore++;
//         if (topic === "css") cssScore++;
//         if (topic === "js") jsScore++;
//       }
//     } else if (inputType === "checkbox") {
//       let selectedOptions = [];
//       question.querySelectorAll(`.ans${z + 1}:checked`).forEach((opt) =>
//         selectedOptions.push(opt.value)
//       );
//       const correctAnswers = answers[z][`question${z + 1}`];
//       if (arraysEqual(selectedOptions, correctAnswers)) {
//         totalScore++;
//         if (topic === "html") htmlScore++;
//         if (topic === "css") cssScore++;
//         if (topic === "js") jsScore++;
//       }
//     } else if (inputType === "select") {
//       const selectedEl = question.querySelector(`.ans${z + 1}`);
//       if (selectedEl && selectedEl.value == answers[z][`question${z + 1}`]) {
//         totalScore++;
//         if (topic === "html") htmlScore++;
//         if (topic === "css") cssScore++;
//         if (topic === "js") jsScore++;
//       }
//     }
//   }

//   showResult(totalScore, htmlScore, cssScore, jsScore, totalQuestions, htmlTotal, cssTotal, jsTotal);
// };
// submitBtn.addEventListener("click", (event) => {
//   event.preventDefault();
//   submitQuiz();
// });


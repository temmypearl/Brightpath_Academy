//INITIALIZATION
const answers = [
  { 
    "question1": "a"
   },                                  
   { 
    "question2": "src" 
   },                                
   { 
    "question3": ["header", "footer", "article"] 
   },      
   { 
    "question4": "ol" 
   },                                 
   { 
    "question5": "tr" 
   },                                  
   { 
    "question6": ["type", "value", "placeholder"]
   },       
   { 
    "question7": "padding"
   },                              
   {
     "question8": "font-size" 
   },                          
   { 
    "question9": ["absolute", "relative", "fixed"] 
   },     
   { 
    "question10": ["px", "em", "cm"] 
   },                    
   { 
    "question11": "color" 
   },                             
   { 
    "question12": "font-weight" 
   },                       
   { 
    "question13": ["let", "var", "const"] 
   },            
   { 
    "question14": "console.log" 
   },                       
   { 
    "question15": ["string", "number", "boolean"] 
   },     
   { 
    "question16": ["for", "while", "foreach"] 
   },         
   { 
    "question17": ["parseInt", "Number"] 
   },             
   { 
    "question18": "===" 
   }                                
];


const questions = document.querySelectorAll(".question");
const nextBtn = document.getElementById("nextBtn");
const prevtBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");
const resultCard = document.getElementById("resultCard");

const scoreEle = document.getElementById("score");
const totalQuestions = questions.length;
const questionList = document.getElementById("questionList");
const qIndex = document.getElementById("qIndex");
const timer = document.getElementById("timer")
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
    timer
   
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

submitBtn.addEventListener("click", () => {
  let scoreA = 0, scoreB = 0, scoreC = 0;
  let totalA = 6, totalB = 6, totalC = 6;

  questions.forEach((question, i) => {
    const correctAnswer = question.getAttribute("data-answer");
    const selectedOption = question.querySelector(`input[name="q${i + 1}"]:checked`);

    if (selectedOption && selectedOption.value === correctAnswer) {
      if (i < 6){ 
        scoreA++; 
      } else if (i < 12) {
        scoreB++;
      }    
      else {
        scoreC++
      };                       
    }
  });

  const totalScore = scoreA + scoreB + scoreC;

  document.getElementById("quizCard").style.display = "none";
  document.getElementById("sidebar").style.display = "none";
  document.getElementById("cbtCont").style.display = "none";
 
  resultCard.classList.remove("hidden");

  scoreEle.innerHTML =
    `HTML: ${scoreA}/${totalA} <br> CSS: ${scoreB}/${totalB} <br> JS: ${scoreC}/${totalC} 
     `;

  const feedbackEle = document.getElementById("feedback");
  if (scoreA < 4 || scoreB < 4 || scoreC < 4 || totalScore < 11) {
    feedbackEle.textContent = "You Failed. Keep practicing!";
    feedbackEle.style.color = "red";
  } else {
    feedbackEle.textContent = "You Passed! Well done!";
    feedbackEle.style.color = "green";
  }
});

const questions = [
{
question:"What is the capital of India?",
options:["Chennai","Delhi","Mumbai","Kolkata"],
answer:"Delhi"
},
{
question:"Which language is used for web pages?",
options:["Python","Java","HTML","C"],
answer:"HTML"
},
{
question:"2 + 2 = ?",
options:["3","4","5","6"],
answer:"4"
}
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionEls = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion(){
let q = questions[currentQuestion];
questionEl.textContent = q.question;

optionEls.forEach((btn,index)=>{
btn.textContent = q.options[index];

btn.onclick = ()=>{
if(btn.textContent === q.answer){
score++;
}
nextBtn.style.display="block";
};
});

nextBtn.style.display="none";
}

nextBtn.addEventListener("click",()=>{
currentQuestion++;

if(currentQuestion < questions.length){
loadQuestion();
}
else{
questionEl.textContent = "Quiz Completed!";
document.getElementById("options").style.display="none";
nextBtn.style.display="none";
scoreEl.textContent = "Your Score: " + score + "/" + questions.length;
}
});

loadQuestion();
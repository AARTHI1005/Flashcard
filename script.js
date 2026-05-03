const question = document.getElementById("question");
const answer = document.getElementById("answer");
const showBtn = document.getElementById("showbtn");
const prevBtn = document.getElementById("prebtn");
const nextBtn = document.getElementById("nextbtn");
answer.style.display="none";
showBtn.addEventListener("click",function() 
{
   if(answer.style.display=="none")
   {
      answer.style.display="block";
   }
   else{
      answer.style.display="none";
   }
});
const flashcards = [

{
question: "What does HTML stand for?",
answer: "HyperText Markup Language"
},

{
question: "What is HTML used for?",
answer: "HTML is used to create the structure of webpages."
},

{
question: "What does CSS stand for?",
answer: "Cascading Style Sheets"
},

{
question: "What is CSS used for?",
answer: "CSS is used to style and design webpages."
},

{
question: "What does JavaScript do in a webpage?",
answer: "JavaScript makes webpages interactive."
},

{
question: "What tag is used to create a button in HTML?",
answer: "The <button> tag."
},

{
question: "Which CSS property changes the text color?",
answer: "The color property."
},

{
question: "Which CSS property changes the background color?",
answer: "The background-color property."
},

{
question: "What does padding do in CSS?",
answer: "Padding adds space between the content and the border."
},

{
question: "What does margin do in CSS?",
answer: "Margin adds space outside an element."
},

{
question: "What does document.getElementById() do?",
answer: "It selects an HTML element using its ID."
},

{
question: "What does addEventListener() do?",
answer: "It listens for events like clicks or mouse actions."
},

{
question: "What does display: none do in CSS?",
answer: "It hides an element from the webpage."
},

{
question: "What is a variable in JavaScript?",
answer: "A variable is used to store data or values."
},

{
question: "What does textContent do in JavaScript?",
answer: "It changes the text inside an HTML element."
}

];
let currentIndex=0;
function showflashcard(){
   question.textContent=flashcards[currentIndex].question;
   answer.textContent=flashcards[currentIndex].answer;
   answer.style.display="none"
}
nextBtn.addEventListener("click",function(){
   if(currentIndex===flashcards.length-1)
   {
      currentIndex=-1;
   }
   currentIndex++;
   showflashcard();
})
prevBtn.addEventListener("click",
   function(){
   if(currentIndex>0)
   {
      currentIndex--;
   }
   else{
      currentIndex= flashcards.length-1;
   }
   showflashcard();
})
const newQuestion=document.getElementById("newquestion");
const newAnswer=document.getElementById("newanswer");
const saveBtn=document.getElementById("savebtn");

saveBtn.addEventListener("click",function(){
   let questionText=newQuestion.value;//gets the text inside the input box
   let answerText=newAnswer.value;
   let newcard={
      question: questionText,
      answer: answerText
   };//create an object

   flashcards.push(newcard);
   currentIndex=flashcards.length-1;
   showflashcard();
   newQuestion.value="";
   newAnswer.value="";
})
const deleteBtn=document.getElementById("deletebtn");

deleteBtn.addEventListener("click",function()
{
   flashcards.splice(currentIndex,1); //remove 1 flashcard at currentIndex
   if(flashcards.length==0)
   {
      question.textContent="No Flashcards available";
      answer.textContent="";
   }
   else{
      if(currentIndex>=flashcards.length)
      {
         currentIndex=flashcards.length-1;
      }
      showflashcard();
   }
})
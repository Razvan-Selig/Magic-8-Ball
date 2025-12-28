let question = document.querySelector(".question");
let input = document.querySelector(".text");
let btn = document.querySelector(".button");
let btnReset = document.querySelector(".reset");
let ballContent = document.querySelector(".ball-mid");
let questionsWrapper = document.querySelector(".questions-wrapper");

let ans;
let table;
let questionsList;
let questionsListItem;

let list = [];

let answers = [
  "Of course",
  "Probably not",
  "It depands on what the universe says",
  "No",
  "I guess no",
  "Most certainly yes",
];

question.textContent = "Ask a question";
let originalText = question.textContent;

btn.addEventListener("click", Input);

function Input() {
  let valueInput = input.value;

  if (!ans) {
    ans = document.createElement("p");
    ballContent.appendChild(ans);
  }

  question.textContent = valueInput;
  input.value = "";

  ans.textContent = "Loading...";

  list.push(valueInput);

  RenderList()

  setTimeout(() => {
    let randomIndex = Math.floor(Math.random() * answers.length);
    ans.textContent = answers[randomIndex];
  }, 2000);
}


function RenderList(){

  if (!table) {
  table = document.createElement("div");
  table.classList.add("questions-list");
  questionsWrapper.appendChild(table);

  questionsList = document.createElement("ul");
  table.appendChild(questionsList);
}

  table.style.display = list.length == 0 ? "none" : "block";

  questionsList.textContent = "";

  list.forEach((item, index) => {
    questionsListItem = document.createElement("li");
    questionsListItem.textContent = item;
    questionsList.appendChild(questionsListItem);

    let questionsBtn = document.createElement("button");
    questionsBtn.textContent = "Delete";
    questionsListItem.appendChild(questionsBtn);

    questionsBtn.addEventListener("click", () => {
      list.splice(index, 1);
      questionsListItem.remove();
      RenderList()
    });
  });
}



function Reset() {
  ans.remove();
  question.textContent = originalText;
  list.length = 0

  if(table){
    table.style.display = "none"
  }
}

btnReset.addEventListener("click", Reset);

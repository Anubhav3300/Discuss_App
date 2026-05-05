let questions = JSON.parse(localStorage.getItem("questions")) || [];
let selectedId = null;

const questionList = document.getElementById("questionList");
const questionForm = document.getElementById("questionForm");
const questionDetails = document.getElementById("questionDetails");


function loadQuestions() {
  questionList.innerHTML = "";

  questions.forEach(q => {
    const li = document.createElement("li");
    li.textContent = q.title;

    li.onclick = () => showQuestion(q.id);

    questionList.appendChild(li);
  });
}


document.getElementById("submitQuestion").onclick = () => {
  const title = document.getElementById("title").value;
  const question = document.getElementById("question").value;

  if (!title || !question) {
    alert("All fields required");
    return;
  }

  const newQ = {
    id: Date.now(),
    title,
    question,
    responses: []
  };

  questions.push(newQ);
  localStorage.setItem("questions", JSON.stringify(questions));

  loadQuestions();
  document.getElementById("title").value = "";
  document.getElementById("question").value = "";
};


function showQuestion(id) {
  selectedId = id;

  const q = questions.find(q => q.id === id);

  questionForm.classList.add("hidden");
  questionDetails.classList.remove("hidden");

  document.getElementById("displayTitle").textContent = q.title;
  document.getElementById("displayQuestion").textContent = q.question;

  loadResponses(q);
}


function loadResponses(q) {
  const responsesDiv = document.getElementById("responses");
  responsesDiv.innerHTML = "";

  q.responses.forEach(r => {
    const div = document.createElement("div");
    div.className = "response-box";
    div.innerHTML = `<b>${r.name}</b><p>${r.comment}</p>`;
    responsesDiv.appendChild(div);
  });
}


document.getElementById("submitResponse").onclick = () => {
  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  if (!name || !comment) {
    alert("Both fields required");
    return;
  }

  const q = questions.find(q => q.id === selectedId);

  q.responses.push({ name, comment });

  localStorage.setItem("questions", JSON.stringify(questions));

  loadResponses(q);

  document.getElementById("name").value = "";
  document.getElementById("comment").value = "";
};


document.getElementById("resolveBtn").onclick = () => {
  questions = questions.filter(q => q.id !== selectedId);
  localStorage.setItem("questions", JSON.stringify(questions));

  questionDetails.classList.add("hidden");
  questionForm.classList.remove("hidden");

  loadQuestions();
};


document.getElementById("newQuestionBtn").onclick = () => {
  questionDetails.classList.add("hidden");
  questionForm.classList.remove("hidden");
};


document.getElementById("search").oninput = (e) => {
  const val = e.target.value.toLowerCase();

  const filtered = questions.filter(q =>
    q.title.toLowerCase().includes(val)
  );

  questionList.innerHTML = "";

  filtered.forEach(q => {
    const li = document.createElement("li");
    li.textContent = q.title;
    li.onclick = () => showQuestion(q.id);
    questionList.appendChild(li);
  });
};

loadQuestions();
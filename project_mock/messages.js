let people = [];
let currentPerson = null;

document.addEventListener("DOMContentLoaded", () => {
  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      people = data;
      renderSelectedProfiles();
    });
});
// შერჩეული პროფილების ჩვენების ფუნქცია
function renderSelectedProfiles() {
  const threadsBox = document.getElementById("threads_box");
  threadsBox.innerHTML = "";

  const storedIds = JSON.parse(localStorage.getItem("selectedProfileIds")) || [];
  const filtered = people.filter(p => storedIds.includes(p.id));

  if (filtered.length === 0) {
    threadsBox.innerHTML = `<div style="padding:20px;text-align:center;color:#666;">
      ჯერჯერობით მოწონებული პროფილები არ გყავს
    </div>`;
    return;
  }

  filtered.forEach(person => {
    const threadDiv = document.createElement("div");
    threadDiv.classList.add("thread");
    threadDiv.innerHTML = `
      <img src="${person["ფოტო"]}" alt="${person["მომხმარებლის სახელი"]}" class="thread_avatar" />
      <span class="thread_name">${person["მომხმარებლის სახელი"]}</span>
    `;
    threadDiv.onclick = () => openChat(person);
    threadsBox.appendChild(threadDiv);
  });
}
// ჩატის გახსნა
function openChat(person) {
  currentPerson = person;
  const chatLayout = document.getElementById("active_chat_layout");
  const chatHeader = document.getElementById("chat_header_info");
  const chatMessages = document.getElementById("chat_messages");
  const noChat = document.querySelector(".no_chat_selected");

  noChat.style.display = "none";
  chatLayout.style.display = "block";
  chatHeader.innerText = person["მომხმარებლის სახელი"];

  loadMessages(person.id);
}
// შეტყობინებების ჩატვირთვა
function loadMessages(personId) {
  const chatMessages = document.getElementById("chat_messages");
  chatMessages.innerHTML = "";
  const savedMessages = JSON.parse(localStorage.getItem(`chat_${personId}`)) || []; // chat_<id>

  savedMessages.forEach(msg => {
    const div = document.createElement("div");
    div.className = `message ${msg.sender}`;
    div.innerText = msg.text;
    chatMessages.appendChild(div);
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}
// შეტყობინების გაგზავნა
function sendMessage(text) {
  if (!text.trim()) return;
  const personId = currentPerson.id;
  const chatMessages = document.getElementById("chat_messages");

  //  შეტყობინების ჩვენება ჩათში 
  const div = document.createElement("div");
  div.className = "message me";
  div.innerText = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  //  შეტყობინების შენახვა LocalStorage-ში 
  const saved = JSON.parse(localStorage.getItem(`chat_${personId}`)) || [];
  saved.push({ text, sender: "me", timestamp: Date.now() });
  localStorage.setItem(`chat_${personId}`, JSON.stringify(saved));

  document.getElementById("message_input").value = "";
}

document.querySelector(".btn_send").onclick = () => {
  sendMessage(document.getElementById("message_input").value);
};
document.getElementById("message_input").onkeypress = (e) => {
  if (e.key === "Enter") sendMessage(e.target.value);
};

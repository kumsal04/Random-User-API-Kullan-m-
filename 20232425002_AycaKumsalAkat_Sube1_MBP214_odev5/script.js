const userList = document.getElementById("userList");
const userTableBody = document.getElementById("userTableBody");
const refreshBtn = document.getElementById("refreshBtn");
const searchInput = document.getElementById("searchInput");
const genderSelect = document.getElementById("genderSelect");
const message = document.getElementById("message");
const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let users = [];

async function getUsers() {
  message.innerHTML = "Kullanıcılar yükleniyor...";
  message.classList.remove("hidden");

  try {
    let response = await fetch("https://randomuser.me/api/?results=12");
    let data = await response.json();

    users = data.results;
    showUsers(users);

    message.classList.add("hidden");
  } catch (error) {
    userList.innerHTML = "";
    userTableBody.innerHTML = "";
    message.innerHTML = "Veriler alınamadı. Lütfen tekrar deneyin.";
    message.classList.remove("hidden");
  }
}

function showUsers(list) {
  userList.innerHTML = "";
  userTableBody.innerHTML = "";

  if (list.length === 0) {
    message.innerHTML = "Kullanıcı bulunamadı.";
    message.classList.remove("hidden");
    return;
  }

  message.classList.add("hidden");

  list.forEach(function (user) {
    let name = user.name.first + " " + user.name.last;

    userList.innerHTML += `
      <div class="user-card" onclick="showDetails('${user.login.uuid}')">
        <img src="${user.picture.large}" alt="Kullanıcı resmi">
        <h3>${name}</h3>
        <p>${user.email}</p>
        <p>${user.location.country}</p>
      </div>
    `;

    userTableBody.innerHTML += `
      <tr>
        <td>${name}</td>
        <td>${user.email}</td>
        <td>${user.location.country}</td>
        <td>${user.gender === "female" ? "Kadın" : "Erkek"}</td>
      </tr>
    `;
  });
}

function filterUsers() {
  let searchText = searchInput.value.toLowerCase();
  let gender = genderSelect.value;

  let filtered = users.filter(function (user) {
    let name = (user.name.first + " " + user.name.last).toLowerCase();
    let country = user.location.country.toLowerCase();
    let email = user.email.toLowerCase();

    let searchControl =
      name.includes(searchText) ||
      country.includes(searchText) ||
      email.includes(searchText);

    let genderControl = gender === "all" || user.gender === gender;

    return searchControl && genderControl;
  });

  showUsers(filtered);
}

function showDetails(id) {
  let user = users.find(function (item) {
    return item.login.uuid === id;
  });

  let name = user.name.first + " " + user.name.last;

  modalBody.innerHTML = `
    <img class="detail-img" src="${user.picture.large}" alt="Kullanıcı resmi">
    <h2>${name}</h2>

    <ul class="detail-list">
      <li><b>E-posta:</b> ${user.email}</li>
      <li><b>Telefon:</b> ${user.phone}</li>
      <li><b>Yaş:</b> ${user.dob.age}</li>
      <li><b>Cinsiyet:</b> ${user.gender === "female" ? "Kadın" : "Erkek"}</li>
      <li><b>Ülke:</b> ${user.location.country}</li>
      <li><b>Şehir:</b> ${user.location.city}</li>
    </ul>
  `;

  detailModal.classList.remove("hidden");
}

refreshBtn.addEventListener("click", getUsers);
searchInput.addEventListener("input", filterUsers);
genderSelect.addEventListener("change", filterUsers);

closeModal.addEventListener("click", function () {
  detailModal.classList.add("hidden");
});

detailModal.addEventListener("click", function (event) {
  if (event.target === detailModal) {
    detailModal.classList.add("hidden");
  }
});

getUsers();
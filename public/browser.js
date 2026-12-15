console.log("Front end JS ishga tushdi");

function itemTemplate(item) {
  return `<li class="list-group-item plan-card adding d-flex align-items-center justify-content-between">
          <span class="item-text">${item.reja}</span>
          <div class="plan-actions">
            <button data-id="${item._id}"
             class="edit-me btn btn-secondary btn-sm mr-1">Oʻzgartirish
            </button> 
            <button data-id="${item._id}" 
            class="delete-me btn btn-danger btn-sm">Oʻchirish</button>
          </div>
        </li>`;
}

// reja yo'q paytda burgut va yozuv chiqadi
function updateEmptyState() {
  const empty = document.getElementById("item-list").children.length === 0;
  document.getElementById("empty-state").classList.toggle("hide", !empty);
}

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (e) {
  e.preventDefault();

  axios
    .post("/create-item", { reja: createField.value })
    .then((response) => {
      document
        .getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data));
      updateEmptyState();
      createField.value = "";
      createField.focus();
    })
    .catch((err) => {
      console.log("Iltimos, qaytadan harakat qiling!");
    });
});

document.addEventListener("click", function (e) {
  console.log(e.target);
  // delete operation
  if (e.target.classList.contains("delete-me")) {
    if (confirm("Aniq oʻchirmoqchimisiz?")) {
      axios
        .post("/delete-item", { id: e.target.getAttribute("data-id") })
        .then((response) => {
          console.log(response.data);
          const item = e.target.closest("li");
          item.classList.add("removing");
          setTimeout(() => {
            item.remove();
            updateEmptyState();
          }, 300);
        })
        .catch((err) => {
          console.log("Iltimos, qaytadan harakat qiling!");
        });
    }
  }

  //edit operation
  if (e.target.classList.contains("edit-me")) {
    const item = e.target.closest("li");
    let userInput = prompt(
      "Oʻzgatirish kiriting",
      e.target.closest("li").querySelector(".item-text").innerHTML,
    );
    if (userInput) {
      axios
        .post("/edit-item", {
          id: e.target.getAttribute("data-id"),
          new_input: userInput,
        })
        .then((response) => {
          console.log(response.data);
          e.target.closest("li").querySelector(".item-text").innerHTML =
            userInput;
        })
        .catch((err) => {
          console.log("Iltimos, qaytadan harakat qiling!");
        });
    }
  }
});

// delete all operation

document.getElementById("clean-all").addEventListener("click", function () {
  axios.post("/delete-all", { delete_all: true }).then((response) => {
    alert(response.data.state);
    document.location.reload();
  });
});

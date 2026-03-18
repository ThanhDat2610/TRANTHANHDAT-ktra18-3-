let contacts = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    number: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 2,
    name: "Trần Thị Bình",
    number: "0912345678",
    email: "tranthibinh@email.com",
  },
];
let nextId = 2;
let idUpdate = null;

let form = document.querySelector("#contact-form");
let nameInput = document.querySelector("#contact-name");
let numberInput = document.querySelector("#contact-phone");
let emailInput = document.querySelector("#contact-email");
let tableBody = document.getElementById("contact-tbody");

let validateForm = (name, number, email) => {
  if (name === "" || number === "" || email === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return false;
  }

  //   if (price < 0 || quantity < 0) {
  //     Swal.fire({
  //       icon: "error",
  //       title: "Oops...",
  //       text: "Something went wrong!",
  //       footer: '<a href="#">Why do I have this issue?</a>',
  //     });
  //     return false;
  //   }
  return true;
};
let renderContacts = (list = contacts) => {
  let newRender = ``;
  list.forEach((contact) => {
    newRender += `
       <tr>
                <td>${contact.id}</td>
                <td>${contact.name}</td>
                <td>${contact.number}</td>
                <td>${contact.email}</td>
                <td>
                  <div class="action-buttons">
                 <button class="btn-edit" onclick="editProduct(${contact.id})">Sửa</button>
<button class="btn-delete" onclick="deleteContact(${contact.id})">Xóa</button>

                  </div>
                </td>
              </tr>
        `;
    tableBody.innerHTML = newRender;
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = nameInput.value.trim();
  let number = numberInput.value;
  let email = emailInput.value;

  if (!validateForm(name, number, email)) return;

  if (idUpdate == null) {
    let pp = {
      id: nextId++,
      name,
      number,
      email,
    };
    contacts.push(pp);
    Swal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success",
    });
    console.log(contacts);
  } else {
    let findContact = contacts.find((contact) => contact.id === idUpdate);

    findContact.name = name;
    findContact.number = number;
    findContact.email = email;
  }
  renderContacts();
  form.reset();
  console.log(contacts);
  
});

let deleteContact = (id) => {
  let findId = contacts.find((contact) => contact.id === id);
  if (!findId);

  let confirmDelete = confirm("Ban co muon xoa khong");
  if (confirmDelete) {
    contacts = contacts.filter((contact) => contact.id !== findId.id);
    renderContacts(contacts);
  } else {
    return;
  }
};

let editProduct = (id) => {
  let findContact = contacts.find((contact) => contact.id === id);
  if (!findContact) return;

  nameInput.value = findContact.name;
  numberInput.value = findContact.number;
  emailInput.value = findContact.email;

  idUpdate = findContact.id;
};

renderContacts(contacts);

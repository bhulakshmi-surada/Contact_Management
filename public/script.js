async function addContact() {

    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    if(name === "" || phone === "") {

        alert("Please Fill All Fields");

        return;
    }

    const response = await fetch(
        "/add-contact",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                phone
            })
        }
    );

    const result = await response.text();

    alert(result);

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";

    loadContacts();
}

async function loadContacts() {

    const response =
        await fetch("/contacts");

    const contacts =
        await response.json();

    const contactList =
        document.getElementById("contact-list");

    contactList.innerHTML = "";

    contacts.forEach((contact) => {

        contactList.innerHTML += `
            <div class="contact-card">

                <div class="contact-info">
                    ${contact.name} - ${contact.phone}
                </div>

                <div>
                    <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">
                        Update
                    </button>

                    <button onclick="deleteContact(${contact.id})">
                        Delete
                    </button>
                </div>

            </div>
        `;
    });
}

async function deleteContact(id) {

    const response = await fetch(
        `/delete-contact/${id}`,
        {
            method: "DELETE"
        }
    );

    const result = await response.text();

    alert(result);

    loadContacts();
}

async function searchContacts() {

    const searchValue =
        document.getElementById("search").value.toLowerCase();

    const response =
        await fetch("/contacts");

    const contacts =
        await response.json();

    const contactList =
        document.getElementById("contact-list");

    contactList.innerHTML = "";

    const filteredContacts =
        contacts.filter((contact) => {

            return contact.name
                .toLowerCase()
                .includes(searchValue);
        });

    filteredContacts.forEach((contact) => {

        contactList.innerHTML += `
            <div class="contact-card">

                <div class="contact-info">
                    ${contact.name} - ${contact.phone}
                </div>

                <div>
                    <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">
                        Update
                    </button>

                    <button onclick="deleteContact(${contact.id})">
                        Delete
                    </button>
                </div>

            </div>
        `;
    });
}

async function editContact(id, currentName, currentPhone) {

    const newName =
        prompt("Enter New Name", currentName);

    const newPhone =
        prompt("Enter New Phone", currentPhone);

    if(!newName || !newPhone) {
        return;
    }

    const response = await fetch(
        `/update-contact/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: newName,
                phone: newPhone
            })
        }
    );

    const result = await response.text();

    alert(result);

    loadContacts();
}

loadContacts();
function showAddContact() {

    document.getElementById("add-contact-section").style.display = "block";

    document.getElementById("view-contact-section").style.display = "none";
}

function showViewContacts() {

    document.getElementById("add-contact-section").style.display = "none";

    document.getElementById("view-contact-section").style.display = "block";

    loadContacts();
}
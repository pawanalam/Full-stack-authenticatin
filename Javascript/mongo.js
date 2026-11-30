async function getUsers() {

    try {
        const response = await fetch("/mongo");


        const data = await response.json();

        const userList = document.getElementById("userList");

        userList.innerHTML = "";

        if (data.length === 0) {
            userList.innerHTML = "<p>No users found.</p>";
            return;
        }

        data.forEach((user, index) => {

            const card = document.createElement("div");

            card.className = "user-card";

            card.innerHTML = `
                        <h3>👤 User ${index + 1}</h3>

                        <p>
                            <strong>Email:</strong>
                            ${user.email}
                        </p>

                        <p>
                            <strong>Password:</strong>
                            ${user.password}
                        </p>

                        <button id="btn" onclick="deleteUser('${user._id}')">
                                  Delete
                         </button>

                         <button id="edit" onclick="editUser('${user._id}')">
                                  Edit
                         </button>

                    `;

            userList.appendChild(card);


        });

    } catch (error) {
        console.log("Error:", error);
        document.getElementById("userList").innerHTML =
            "<p>Unable to load users.</p>";
    }
}

getUsers();


// delete data using onclick button -----------------------------------------------
async function deleteUser(id) {

    const response = await fetch(`/delete/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    alert(result.message);

    if (response.ok) {
        getUsers();
    }
}

// Edit data button-------------------------------------------------------------------
const editUser = async (id) => {

    let show = document.getElementById("updateForm");
    show.style.display = "block";

    const userList = document.getElementById("userList");
    userList.before(show);

    // this id put in the variable to use in another function for upafte data.
    selectedId = id;

};

// this fubction edit the data and update in daatabase------------------------
let edit = document.getElementById("updateForm");

edit.addEventListener("submit", async () => {

    let email = document.getElementById("updateEmail").value;
    let password = document.getElementById("updatePassword").value;

    let response = await fetch(`/update/${selectedId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const data = await response.json();
    if (response.ok) {

        alert(data.message);

    } else {

        // this error msg alert 
        alert(data.message);

    }

})

// cancle nutton for hide the edit form-----------------------------------------
let cancle = document.getElementById("cancelUpdate");

cancle.addEventListener("click", () => {
    let show = document.getElementById("updateForm");
    show.style.display = "none";
})
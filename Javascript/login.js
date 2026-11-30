 const form = document.getElementById("signupForm");

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const response = await fetch("/login", {
            method: "POST",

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

            window.location.href = data.redirect;
            alert(data.message);

        } else {

            // this show error msg  
            document.getElementById("message").innerText = data.message;

        }


    });
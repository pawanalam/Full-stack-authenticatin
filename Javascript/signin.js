const form = document.getElementById("signupForm");

// we use here sumit method becuse we have use form tag not button.
form.addEventListener("submit", async (e) => {

    // Normally, when you submit an HTML form, the browser reloads the page.

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("/mongodb", {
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

    // this code is use for redirecting on other page .
    // response.ok === true → Server returns a successful HTTP status(200–299).
    // response.ok === false → Server returns an unsuccessful HTTP status(400–599, etc.).
    if (response.ok) {

        window.location.href = data.redirect;
        alert(data.message);

    } else {
        //this code is use for showing error meddage of backend on frotend page.
        document.getElementById("message").innerText = data.message;

    }

});
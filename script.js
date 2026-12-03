const usuario = document.getElementById("usuario");

const password = document.getElementById("password");

const userField = document.getElementById("userField");

const passwordField = document.getElementById("passwordField");

const togglePassword = document.getElementById("togglePassword");

const eyeIcon = document.getElementById("eyeIcon");

const loginForm = document.getElementById("loginForm");

const formMessage = document.getElementById("formMessage");



let activeInput = usuario;



function selectField(input) {

    activeInput = input;


    userField.classList.remove("active");

    passwordField.classList.remove("active");


    if (input === usuario) {

        userField.classList.add("active");

    } else {

        passwordField.classList.add("active");

    }

    input.focus();

    formMessage.textContent = "";
}




usuario.addEventListener("focus", () => {

    selectField(usuario);

});



password.addEventListener("focus", () => {

    selectField(password);

});



function insertNumber(number) {

    const input = activeInput;

    const start = input.selectionStart ?? input.value.length;

    const end = input.selectionEnd ?? input.value.length;

    input.value =
        input.value.substring(0, start) +
        number +
        input.value.substring(end);


    const newPosition = start + number.length;

    input.focus();

    input.setSelectionRange(newPosition, newPosition);


    input.dispatchEvent(new Event("input", {
        bubbles: true
    }));

    formMessage.textContent = "";
}



document.querySelectorAll("[data-key]").forEach(button => {

    button.addEventListener("click", () => {

        const number = button.dataset.key;

        insertNumber(number);

    });

});



function deleteNumber() {

    const input = activeInput;

    const start = input.selectionStart ?? input.value.length;

    const end = input.selectionEnd ?? input.value.length;

    if (start === end && start > 0) {

        input.value =
            input.value.substring(0, start - 1) +
            input.value.substring(end);

        input.setSelectionRange(start - 1, start - 1);

    } else if (start !== end) {

        input.value =
            input.value.substring(0, start) +
            input.value.substring(end);

        input.setSelectionRange(start, start);

    }

    input.focus();

    input.dispatchEvent(new Event("input", {
        bubbles: true
    }));

    formMessage.textContent = "";
}




document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);



let passwordVisible = false;


togglePassword.addEventListener("click", () => {

    passwordVisible = !passwordVisible;

    if (passwordVisible) {

        password.type = "text";

        togglePassword.setAttribute(
            "aria-label",
            "Ocultar contraseña"
        );

        togglePassword.setAttribute(
            "title",
            "Ocultar contraseña"
        );


        eyeIcon.innerHTML = `
            <path d="M3 3l18 18"/>
            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
            <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15 15 0 0 1-3.1 3.8"/>
            <path d="M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 3-.5"/>
        `;

    } else {


        password.type = "password";

        togglePassword.setAttribute(
            "aria-label",
            "Mostrar contraseña"
        );

        togglePassword.setAttribute(
            "title",
            "Mostrar contraseña"
        );

        
        eyeIcon.innerHTML = `
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/>
            <circle cx="12" cy="12" r="3"/>
        `;

    }


    selectField(password);

});




function enterAction() {

    if (activeInput === usuario) {

        selectField(password);

    } else {

        loginForm.requestSubmit();

    }

}


document.querySelector('[data-action="enter"]')
    .addEventListener("click", enterAction);



loginForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const userValue = usuario.value.trim();

    const passwordValue = password.value;

    if (!userValue) {

        formMessage.textContent = "Ingresa tu usuario.";

        selectField(usuario);

        return;

    }

    if (!passwordValue) {

        formMessage.textContent = "Ingresa tu contraseña.";

        selectField(password);

        return;

    }

    formMessage.textContent =
        "Datos ingresados correctamente. Falta conectar el sistema de autenticación.";

});



selectField(usuario);
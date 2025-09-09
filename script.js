function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let errorMsg = document.getElementById("error-msg");

    // Usuário e senha fixos para teste
    if (user === "tayla" && pass === "1234") {
        window.location.href = "home.html"; // redireciona
    } else {
        errorMsg.textContent = "Usuário ou senha inválidos!";
    }
}
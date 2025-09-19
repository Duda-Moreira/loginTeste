function login() {
    const email = document.getElementById("email").value; 
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (email === "bostacaralhenta@gmail.com" && senha === "123456") {
        mensagem.textContent = "Login bem-sucedido!";
        mensagem.className = "message success";
        mensagem.style.color = "greenyellow";
    } else {
        mensagem.textContent = "Email ou senha incorretos.";
        mensagem.className = "message error";
    }
}
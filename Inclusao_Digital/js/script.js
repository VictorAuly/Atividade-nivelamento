function loadNavbar() {
    const navContainer = document.getElementById('navbar-container');
    const path = window.location.pathname.includes('pages') ? '../nav-bar/navbar.html' : 'nav-bar/navbar.html';

    fetch(path)
        .then(response => response.text())
        .then(data => {
            navContainer.innerHTML = data;
        })
        .catch(err => console.error('Erro ao carregar a navbar:', err));
}

window.onload = loadNavbar;

document.addEventListener('submit', function(e) {
    if (e.target && e.target.id === 'loginForm') {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;
        const confirma = document.getElementById('confirmar-senha').value;
        const msgErro = document.getElementById('mensagem-erro');

        if (senha !== confirma) {
            msgErro.textContent = "As senhas não coincidem!";
            return;
        }

        if (email === "admin@gmail.com" && senha === "123456") {
            alert("Login realizado com sucesso!");
            window.location.href = "../index.html";
        } else {
            msgErro.textContent = "E-mail ou senha incorretos!";
        }
    }
});
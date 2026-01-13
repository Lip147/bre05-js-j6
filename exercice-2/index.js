let form = document.querySelector("form");
form.addEventListener('submit', function(event) {
    event.preventDefault();
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    
    console.log('Nom d\'utilisateur:', username);
    console.log('Mot de passe:', password);
    
    event.target.submit();
});

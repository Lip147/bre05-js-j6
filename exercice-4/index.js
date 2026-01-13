let form = document.querySelector('#signup-form');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm_password');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    if (password.value === confirmPassword.value) {
        password.classList.remove('invalid');
        password.classList.add('valid');
        
        confirmPassword.classList.remove('invalid');
        confirmPassword.classList.add('valid');
        
        console.log('Mots de passe identiques');
    } else {
        password.classList.remove('valid');
        password.classList.add('invalid');
        
        confirmPassword.classList.remove('valid');
        confirmPassword.classList.add('invalid');
        
        console.log('Mots de passe différents');
    }
});
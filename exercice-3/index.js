let textInput = document.querySelector('#nom');
let selectInput = document.querySelector('#pays');
let textareaInput = document.querySelector('#message')

textInput.addEventListener('input', function(event) {
    console.log('Champ texte:', event.target.value);
});

selectInput.addEventListener('change', function(event) {
    console.log('Select:', event.target.value);
});

textareaInput.addEventListener('input', function(event) {
    console.log('Textarea:', event.target.value);
});

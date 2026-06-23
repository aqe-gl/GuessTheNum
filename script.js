let secretNumber = 6;

document.querySelector('.check').onclick = function() {
    console.log('clicked!');
    let userNumber = document.getElementById('number').value;
    console.log(typeof(userNumber));
    if (userNumber == secretNumber) {
        console.log("You guessed it")
    }
    if (userNumber > secretNumber) {
        console.log("The number is smaller")
    }
};
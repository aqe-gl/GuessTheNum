let numberInput = document.getElementById('number');
numberInput.focus();
let attempts = 3;
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let secretNumber = getRandomInt(1, 10);
console.log(secretNumber);

document.querySelector('.check').onclick = function() {

    function updateAttempts() {
        document.getElementById("attempts").innerHTML = attempts;

    }
    updateAttempts()
    console.log('clicked!');
    let userNumber = parseInt(numberInput.value);
    console.log(typeof(userNumber));
    numberInput.value = '';
    let hint = document.querySelector('.hint');
    if (userNumber === secretNumber) {
        console.log("You guessed it")
        document.querySelector('.win').style.display = 'block';
        document.querySelector('.start').style.backgroundColor = 'blue';
        hint.classList.remove('red-text');
        hint.innerHTML = 'Congratulations!';
    }
    else if (userNumber > secretNumber) {
        console.log("The number is smaller")
        hint.innerHTML = 'The secret number is smaller than ' + userNumber;
        hint.classList.add('red-text');
        attempts-=1;
        console.log(attempts)
    }
    else if (userNumber < secretNumber) {
        console.log("The number is bigger")
        hint.innerHTML = 'The secret number is bigger than ' + userNumber;
        hint.classList.add('red-text');
        attempts-=1;
        console.log(attempts)
    }
    if (attempts === 0) {
        alert("You ran out of attempts! " + secretNumber)
        location.reload()
    }

    updateAttempts()

};

document.querySelector('.start').onclick = function() {
    location.reload();
}


let attempts = 3;
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}
let secretNumber = getRandomInt(10);
console.log(secretNumber);

document.querySelector('.check').onclick = function() {
    function myFunction() {
        document.getElementById("attempts").innerHTML = attempts;

    }
    myFunction()
    console.log('clicked!');
    let userNumber = parseInt(document.getElementById('number').value);
    console.log(typeof(userNumber));
    if (userNumber === secretNumber) {
        console.log("You guessed it")
        document.querySelector('.win').style.display = 'block';
        document.querySelector('.start').style.backgroundColor = 'blue';
    }
    else if (userNumber > secretNumber) {
        console.log("The number is smaller")
        attempts-=1;
        console.log(attempts)
    }
    else if (userNumber < secretNumber) {
        console.log("The number is bigger")
        attempts-=1;
        console.log(attempts)
    }
    if (attempts === 0) {
        alert("You ran out of attempts!")
        location.reload()
    }

    myFunction()
};

document.querySelector('.start').onclick = function() {
    location.reload();
}


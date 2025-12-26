// const number = parseInt(Math.random()*100 + 1);
// // console.log(number);
// const submitvalue = document.querySelector('#sbmit');
// submitvalue.addEventListener ('click' , function(e){
//     e.preventDefault();
//    const userinput =  parseInt(document.querySelector('.guessField').value);
//    console.log(userinput);
// });
 //////////////////////

 let number = parseInt(Math.random()*100 + 1);
// console.log(number);    
const userinput = document.querySelector('#guessField');
// console.log(userinput);
const submit = document.querySelector('#sbmit');
// console.log(submit);
const yourans = document.querySelector('.guesses');
// console.log(yourans);
const leftones = document.querySelector('.remained');
// console.log(leftones);
const lowhigh = document.querySelector('.lowhigh');
// console.log(lowhigh);
const startover = document.querySelector('.result');
// console.log(startover);

const p = document.createElement('p');
// console.log(p);
let prevguess = [];
// console.log(prevguess);
let numGuess = 1;
// console.log(numGuess);

let playGame = true;
if (playGame){
    submit.addEventListener('click' , function (e){
        e.preventDefault();
         const guess = parseInt(userinput.value);
         console.log(guess);
         validateGuess(guess);
    });
}
function validateGuess(guess)
{
    if(isNaN(guess))
        {
            alert('please enter a valid number');
        }
        else if (guess < 1)
            {
                alert('please enter a number more than one');
            }
         else if(guess >100)
            {
                alert('please enter a number less than 100');
            }  
            else
            {
                prevguess.push(guess);

            } 
            if(numGuess === 11)
                {
                    displayGuess(guess);
                    displayMessage(`game over random number was ${number}`);
                    endGame();
                }
                else
                {
                    displayGuess(guess);
                    checkGuess(guess);
                }
}
function displayGuess(guess)
{
    userinput.value = '';
    yourans.innerHTML += `${guess}  ` ;
    numGuess++;
    leftones.innerHTML = `${11 -numGuess} `;
}
function checkGuess(guess)
{
        if(guess==number)
            {
                displayMessage(`you guessed right number`)
                endGame();
            }
        else if(guess<number)
            {
                displayMessage(`number is too low`)
            }
         else if(guess>number)
                {
                    displayMessage(`number is too high`)
                }

}
function displayMessage(message)
{
    lowhigh.innerHTML = `<h2>${message}</h2>`;
}
function endGame()
{
    userinput.value = '';
    userinput.setAttribute('disabled' , '');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newgame">start new game </h2>`;
    startover.appendChild(p);
    console.log(startover);
    playGame=false;
    newGame();
}
function newGame()
{
     const newbtn = document.querySelector('#newgame');
     console.log(newbtn)
     newbtn.addEventListener('click', function(e){
        number = parseInt(Math.random() * 100 + 1);
        prevguess = [];
        numGuess = 1;
        yourans.innerHTML  = '';
        leftones.innerHTML = `${11 - numGuess} `;
        userinput.removeAttribute('disabled');
        startover.removeChild(p);
        playGame = true;
     });
}





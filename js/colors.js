const myBtn = document.querySelector('button');
const myBox = document.querySelector('.box');

const colors = ["red", "blue", "yellow", "black", "green", "purple"];

myBtn.addEventListener('click', changeColor);

function changeColor() {
    let randomIndex = Math.floor(Math.random()*colors.length);
    console.log(randomIndex);
    myBox.style.backgroundColor = colors[randomIndex];
}
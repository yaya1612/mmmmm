let myAudio = new Audio(""); // Create an Audio object with the file 'Ceylon.mp3'

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}



function GameLoop() {
    if (myAudio.paused) { // Check if the audio is paused
        myAudio.play(); // If paused, play the audio
    }
}
  setTimeout( function(){
    document.getElementById("ca").style.display ="block";
 }, 1000);
  setTimeout( function(){
    document.getElementById("cak").style.display ="block";
 }, 1500);
  setTimeout( function(){
    document.getElementById("cake").style.display ="block";
 }, 2000);
  setTimeout( function(){
    document.getElementById("cakee").style.display ="block";
 }, 2500);
  setTimeout( function(){
    document.getElementById("creama").style.display ="block";
 }, 3000);
 setTimeout( function(){
    document.getElementById("candle").style.display ="block";
 }, 5500);
 setTimeout( function(){
    document.getElementById("flame").style.display ="block";
 }, 6500);
  setTimeout( function(){
    document.getElementById("text").style.display ="block";
 }, 6500);
   setTimeout( function(){
    document.getElementById("text1").style.display ="block";
 }, 7500);
 
var end = Date.now() + (5 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];



var end = Date.now() + (15 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];


  setTimeout(function(){

var end = Date.now() + (5 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];

(function frame() {
  confetti({
    particleCount: 2,
    angle: 60,
    spread: 35,
    origin: { x: 0 },
    colors: colors
  });
  confetti({
    particleCount: 2,
    angle: 120,
    spread: 35,
    origin: { x: 1 },
    colors: colors
  });

  if (Date.now() < end) {
    requestAnimationFrame(frame);
  }
}())},8500);



setTimeout(function() {
  document.querySelector('.bunting-container').style.display = 'flex';
}, 10000);
setTimeout(function() {
  document.querySelector('.bunting-container').style.display = 'flex';
}, 000);
setTimeout(function() {
  document.querySelector('.bunting-containe').style.display = 'flex';
}, 0000);
setTimeout(function() {
  document.querySelector('.halas.h').style.display = 'block';
}, 2000);
setTimeout(function() {
  document.querySelector('.halas.a').style.display = 'block';
}, 2300);
setTimeout(function() {
  document.querySelector('.halas.p').style.display = 'block';
}, 2600);
setTimeout(function() {
  document.querySelector('.halas.pa').style.display = 'block';
}, 2900);
setTimeout(function() {
  document.querySelector('.halas.ya').style.display = 'block';
}, 3100);
setTimeout(function() {
  document.querySelector('.halas.b').style.display = 'block';
}, 3300);
setTimeout(function() {
  document.querySelector('.halas.i').style.display = 'block';
}, 3600);
setTimeout(function() {
  document.querySelector('.halas.r').style.display = 'block';
}, 3900);
setTimeout(function() {
  document.querySelector('.halas.t').style.display = 'block';
}, 4200);
setTimeout(function() {
  document.querySelector('.halas.hh').style.display = 'block';
}, 4500);
setTimeout(function() {
  document.querySelector('.halas.d').style.display = 'block';
}, 4800);
setTimeout(function() {
  document.querySelector('.halas.aa').style.display = 'block';
}, 5100);
setTimeout(function() {
  document.querySelector('.halas.ye').style.display = 'block';
}, 5400);


var end = Date.now() + (5 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];



var end = Date.now() + (15 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];


  setTimeout(function(){

var end = Date.now() + (5 * 1000);

// go Buckeyes!
var colors = ['#bb0000', '#ffffff'];

(function frame() {
  confetti({
    particleCount: 2,
    angle: 60,
    spread: 35,
    origin: { x: 0 },
    colors: colors
  });
  confetti({
    particleCount: 2,
    angle: 120,
    spread: 35,
    origin: { x: 1 },
    colors: colors
  });

  if (Date.now() < end) {
    requestAnimationFrame(frame);
  }
}())},5600);
const balloonContainer = document.getElementById("balloon-container");

function random(num) {
  return Math.floor(Math.random() * num);
}

function getRandomStyles() {
  var r = random(255);
  var g = random(255);
  var b = random(255);
  var mt = random(200);
  var ml = random(50);
  var dur = random(5) + 5;
  return `
  background-color: rgba(${r},${g},${b},0.7);
  color: rgba(${r},${g},${b},0.7); 
  box-shadow: inset -7px -3px 10px rgba(${r - 10},${g - 10},${b - 10},0.7);
  margin: ${mt}px 0 0 ${ml}px;
  animation: float ${dur}s ease-in infinite
  `;
}

function createBalloons(num) {
  for (var i = num; i > 0; i--) {
    var balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.cssText = getRandomStyles();
    balloonContainer.append(balloon);
  }
}

function removeBalloons() {
  balloonContainer.style.opacity = 0;
  setTimeout(() => {
    balloonContainer.remove()
  }, 500)
}

window.addEventListener("load", () => {
  createBalloons(30)
});

window.addEventListener("click", () => {
  removeBalloons();
});
setTimeout(function() {
  document.querySelector('.balloon-container').style.display = 'block';
}, 8400);
setTimeout(function() {
  document.querySelector('.halas.naql').style.display = 'block';
}, 5400);

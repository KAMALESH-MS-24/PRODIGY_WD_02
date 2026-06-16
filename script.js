let startTime;
let elapsed = 0;
let timer;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const ring = document.querySelector(".ring");

/* 🔊 SOUND EFFECTS */
const startSound = new Audio("https://www.soundjay.com/buttons/sounds/button-09.mp3");
const pauseSound = new Audio("https://www.soundjay.com/buttons/sounds/button-10.mp3");
const lapSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
const resetSound = new Audio("https://www.soundjay.com/buttons/sounds/button-21.mp3");

function format(ms){
let h = Math.floor(ms/3600000);
let m = Math.floor((ms%3600000)/60000);
let s = Math.floor((ms%60000)/1000);
let cs = Math.floor((ms%1000)/10);

return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;
}

/* PROGRESS RING */
function updateRing(){
let sec = (elapsed/1000)%60;
let percent = (sec/60)*100;
ring.style.setProperty("--progress", percent + "%");
}

/* START / PAUSE */
function startStop(){

if(!running){

startSound.play();

startTime = Date.now() - elapsed;

timer = setInterval(()=>{
elapsed = Date.now() - startTime;
display.textContent = format(elapsed);
updateRing();
},10);

running = true;
startBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}
else{

pauseSound.play();

clearInterval(timer);
running = false;
startBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
}
}

/* LAP */
function addLap(){

lapSound.play();

let li = document.createElement("li");

let text = document.createElement("span");
text.textContent = format(elapsed);

let del = document.createElement("button");
del.innerHTML = '<i class="fa-solid fa-trash"></i>';
del.style.width="30px";
del.style.height="30px";
del.onclick = ()=> li.remove();

li.appendChild(text);
li.appendChild(del);

document.getElementById("lapList").appendChild(li);
}

/* CLEAR LAPS */
function clearLaps(){
document.getElementById("lapList").innerHTML="";
}

/* RESET POPUP */
function resetAsk(){
document.getElementById("popup").style.display="flex";
}

function confirmReset(ok){
document.getElementById("popup").style.display="none";

if(ok){

resetSound.play();

clearInterval(timer);
running=false;
elapsed=0;
display.textContent="00:00:00.00";
ring.style.setProperty("--progress","0%");
document.getElementById("lapList").innerHTML="";
startBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
}
}
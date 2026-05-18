const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl    = document.getElementById('ampm');
const dateEl    = document.getElementById('date');

function addZero(number) {
  return number < 10 ? '0' + number : number;
}


function updateClock() {

 
  const now     = new Date();
  let   hours   = now.getHours();    // 0–23
  const minutes = now.getMinutes();  // 0–59
  const seconds = now.getSeconds();  // 0–59


  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;  

 
  hoursEl.textContent   = addZero(hours);
  minutesEl.textContent = addZero(minutes);
  secondsEl.textContent = addZero(seconds);
  ampmEl.textContent    = ampm;

 
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June',
 'July','August','September','October','November','December'];

  const dayName   = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const dayNum    = now.getDate();
  const year      = now.getFullYear();

  dateEl.textContent = `${dayName}, ${monthName} ${addZero(dayNum)} ${year}`;
}



updateClock();                     
setInterval(updateClock, 1000);    
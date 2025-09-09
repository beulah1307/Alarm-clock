const clockDisplay = document.getElementById('clock');
const alarmTimeInput = document.getElementById('alarmTime');
const setAlarmBtn = document.getElementById('setAlarmBtn');
const clearAlarmBtn = document.getElementById('clearAlarmBtn');
const alarmStatus = document.getElementById('alarmStatus');
const alarmSound = document.getElementById('alarmSound');

let alarmTime = null;

// Update digital clock every second
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  clockDisplay.textContent = `${hours}:${minutes}`;

  // Check if it's alarm time
  if (alarmTime && `${hours}:${minutes}` === alarmTime) {
    alarmSound.play();
    alarmStatus.textContent = "⏰ Alarm ringing!";
    alarmTime = null; // Auto-clear after trigger
  }
}

// Set alarm
setAlarmBtn.addEventListener('click', () => {
  const time = alarmTimeInput.value;
  if (time) {
    alarmTime = time;
    alarmStatus.textContent = `Alarm set for ${time}`;
  } else {
    alert("Please select a valid time.");
  }
});

// Clear alarm
clearAlarmBtn.addEventListener('click', () => {
  alarmTime = null;
  alarmStatus.textContent = "Alarm cleared";
});

// Stop alarm manually
document.addEventListener('keydown', (e) => {
  if (e.key === "Escape") {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmStatus.textContent = "";
  }
});

// Start updating clock
setInterval(updateClock, 1000);
updateClock(); // Initial call
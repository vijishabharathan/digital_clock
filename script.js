// 1. Global Variables
let alarmTime = null;
let timerInterval = null;
const alarmAudio = document.getElementById('alarmSound');


function updateClock() {
    const now = new Date();
    
    // Get hours, minutes, and seconds in 24-hour format
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    
    const currentTimeString = `${h}:${m}:${s}`;
    
   
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.textContent = currentTimeString;
    }

    const alarmCheck = `${h}:${m}`;
    if (alarmTime === alarmCheck && s === "00") {
        playAlarm();
    }
}


function setAlarm() {
    const alarmInput = document.getElementById('alarmTime');
    if (alarmInput.value) {
        alarmTime = alarmInput.value;
        alert("Alarm set for: " + alarmTime);
    } else {
        alert("Please select a time first!");
    }
}

function playAlarm() {
    alarmAudio.play().catch(error => {
        console.log("Audio play blocked. Click anywhere on the page to allow sound.");
    });
    
    
    document.getElementById('stopAlarmBtn').classList.remove('hidden');
    document.getElementById('clock').style.color = "#ff0055";
    document.getElementById('clock').style.borderColor = "#ff0055";
}

function stopAlarm() {
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
    alarmTime = null; // Reset alarm
    
    // Hide stop button and revert clock color to Teal
    document.getElementById('stopAlarmBtn').classList.add('hidden');
    document.getElementById('clock').style.color = "#00ffcc";
    document.getElementById('clock').style.borderColor = "#00ffcc";
}


function startTimer() {
    
    clearInterval(timerInterval);
    
    let seconds = parseInt(document.getElementById('timerInput').value);
    
    if (isNaN(seconds) || seconds <= 0) {
        alert("Please enter a valid number of seconds!");
        return;
    }

    const display = document.getElementById('timerDisplay');

    timerInterval = setInterval(() => {
        seconds--;
        
        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;
        
        
        display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        if (seconds <= 0) {
            clearInterval(timerInterval);
            display.textContent = "00:00";
            
            
            alarmAudio.play();
            
            
            setTimeout(() => { 
                alarmAudio.pause(); 
                alarmAudio.currentTime = 0; 
                alert("Timer Finished!"); 
            }, 2000);
        }
    }, 1000);
}

// Start the clock interval (Run every 1000ms)
setInterval(updateClock, 1000);

// Run immediately on page load so there's no 1-second delay
updateClock();

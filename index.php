<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Digital Clock - Alarm & Timer</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>

    <div class="container">
        <div id="clock" class="clock">
            <?php 
                date_default_timezone_set('Asia/Kolkata');
                echo date('H:i:s'); 
            ?>
        </div>

        <div class="controls">
            <div class="box">
                <h3>ALARM</h3>
                <input type="time" id="alarmTime">
                <button onclick="setAlarm()">Set Alarm</button>
                <button onclick="stopAlarm()" id="stopAlarmBtn" class="hidden">Stop</button>
            </div>

            <div class="box">
                <h3>TIMER</h3>
                <input type="number" id="timerInput" placeholder="Secs">
                <button onclick="startTimer()">Start</button>
                <div id="timerDisplay">00:00</div>
            </div>
        </div>
    </div>

    <audio id="alarmSound" src="beep.wav" loop></audio>

    <script src="script.js"></script>
</body>
</html>

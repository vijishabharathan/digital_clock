<!DOCTYPE html>
<html lang="en">
<head><title>Digital Clock</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="clock" class="clock">
        <?php
        date_default_timezone_set('Asia/Kolkata');
        echo date('h:i:s')
        ?>
    </div>
    <script src="script.js"></script>
</body>
</html>
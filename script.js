function updateClock() {
    const now = new Date(); 
    
    // 24 മണിക്കൂർ ഫോർമാറ്റിൽ നേരിട്ട് എടുക്കുന്നു
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    // ഡിസ്‌പ്ലേയിൽ AM/PM ഒഴിവാക്കി സമയം മാത്രം നൽകുന്നു
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000); 


updateClock(); 

let alertedMedicines = [];

// Ask notification permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

// Enable browser audio after user interaction
document.addEventListener("click", () => {

    console.log("Audio Enabled");

}, { once: true });


// ==============================
// Check Medication Time
// ==============================

function checkMedicationTime() {

    let now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');

    let minutes = String(now.getMinutes()).padStart(2, '0');

    let currentTime = `${hours}:${minutes}`;

    console.log("Current Time:", currentTime);

    // Get all medication rows
    let rows = document.querySelectorAll("tbody tr");

    rows.forEach((row, index) => {

        let medTime = row.querySelector(".med-time")
                         .innerText
                         .trim();

        // MySQL gives HH:MM:SS
        medTime = medTime.substring(0,5);

        let medicineName = row.children[1].innerText;

        console.log("Medicine Time:", medTime);

        // Check matching time
        if (
            currentTime === medTime &&
            !alertedMedicines.includes(index + currentTime)
        ) {

            alertedMedicines.push(index + currentTime);

            // ==============================
            // PLAY CUSTOM ALARM AUDIO
            // ==============================

            let audio = new Audio(
                "/static/audio/alarm.mp3"
            );

            audio.volume = 1.0;

            audio.play();

            // ==============================
            // POPUP ALERT
            // ==============================

            alert(`💊 Time to take ${medicineName}`);

            // ==============================
            // DESKTOP NOTIFICATION
            // ==============================

            if (Notification.permission === "granted") {

                new Notification(
                    "💊 Medication Reminder",
                    {
                        body: `Time to take ${medicineName}`,
                        icon: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
                    }
                );
            }

            // ==============================
            // VOICE SPEAKING
            // ==============================

            let speech = new SpeechSynthesisUtterance(
                `Time to take ${medicineName}`
            );

            speech.lang = "en-US";

            speech.volume = 1;

            speech.rate = 1;

            speech.pitch = 1;

            window.speechSynthesis.speak(speech);
        }

    });

}

// Run every second
setInterval(checkMedicationTime, 1000);
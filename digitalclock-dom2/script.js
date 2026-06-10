let is24Hour = false;
            // Feature 1 & 2: Display current time and date
            const timeElement = document.getElementById("time");
            const dateElement = document.getElementById("date");

            // Feature 3 & 4: 12/24 hour toggle
            const toggleBtn = document.getElementById("toggle-btn");
            function updateTime() { 
                const now = new Date();

                let hours = now.getHours();
                let minutes = String(now.getMinutes()).padStart(2,"0");
                let seconds =  String(now.getSeconds()).padStart(2,"0");
                let ampm = "";
                // Feature 3: Convert to 12-hour format if needed
                if (!is24Hour) {
                    ampm = hours >= 12 ? "PM" : "AM";
                    hours = hours % 12;
                    hours = hours === 0 ? 12 : hours; // 0 should be 12 AM
                }

                // Feature 1: Display time
                timeElement.textContent =`
                ${String(hours).padStart(2, "0")}:${minutes}:${seconds} `+
                (is24Hour ? "" :`  ${ampm}`);

                // Feature 2: Display current date in DD/MM/YYYY
                let day = String(now.getDate()).padStart(2, "0");
                let month = String(now.getMonth() + 1).padStart(2, "0"); // +1 because months are 0-indexed
                let year = now.getFullYear();
    
                dateElement.textContent = `${day}/${month}/${year}`;
            } 
            // Feature 4: Toggle button functionality
            toggleBtn.addEventListener("click", () => {
                // Toggle the format
                is24Hour = !is24Hour;
    
                // Update button text
                    toggleBtn.textContent = is24Hour 
                    ? "Switch to 12-hour format"
                    : "Switch to 24-hour format";
    
                // Update time immediately after toggle
                updateTime();
            });
            // Feature 5: Real-time update
            updateTime(); // Call once so clock shows immediately on load
            //update every second
            setInterval(updateTime, 1000);
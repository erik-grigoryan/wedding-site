document.addEventListener("DOMContentLoaded", () => {
    const weddingDate = new Date("2026-06-06T00:00:00").getTime();

    const countdownCards = document.querySelectorAll(".countdown-card strong");

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            countdownCards[0].textContent = "00";
            countdownCards[1].textContent = "00";
            countdownCards[2].textContent = "00";
            countdownCards[3].textContent = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        countdownCards[0].textContent = String(days).padStart(2, "0");
        countdownCards[1].textContent = String(hours).padStart(2, "0");
        countdownCards[2].textContent = String(minutes).padStart(2, "0");
        countdownCards[3].textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    const rsvpForm = document.querySelector(".rsvp-form");

    if (!rsvpForm) return;

    const submitButton = rsvpForm.querySelector("button");

    const formEndpoint = "/.netlify/functions/send-rsvp";

    rsvpForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nameInput = rsvpForm.querySelector('input[name="name"]');
        const guestsInput = rsvpForm.querySelector('input[name="guests"]');
        const phoneInput = rsvpForm.querySelector('input[name="phone"]');
        const messageInput = rsvpForm.querySelector('input[name="message"]');

        const name = nameInput.value.trim();
        const guests = guestsInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !guests || !phone) {
            alert("Please fill in your name, number of guests and phone number.");
            return;
        }

        const formData = {
            name,
            guests,
            phone,
            message,
            wedding: "Mariam & Robert",
            date: "6 June 2026"
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";

            const response = await fetch(formEndpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error("Form sending failed");
            }

            alert("Thank you! Your RSVP has been sent.");
            rsvpForm.reset();
        } catch (error) {
            alert("Something went wrong. Please try again later.");
            console.error(error);
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send ✉";
        }
    });
});
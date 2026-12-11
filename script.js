
const form = document.getElementById("rsvp-form");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

let campData = null;


// LOAD CAMP INFORMATION

async function loadCamp() {

    try {

        const response = await fetch("camp.json");

        if (!response.ok) {
            throw new Error("Could not load camp information.");
        }

        campData = await response.json();

        // HERO

        document.getElementById("camp-title").textContent =
            campData.title;

        document.getElementById("camp-subtitle").textContent =
            campData.subtitle;

        document.getElementById("hero-description").textContent =
            campData.heroDescription;

        // CAMP DETAILS

        document.getElementById("camp-date").textContent =
            campData.date;

        document.getElementById("camp-location").textContent =
            campData.location;

        document.getElementById("camp-time").textContent =
            campData.time;

        document.getElementById("camp-cost").textContent =
            campData.cost;

        document.getElementById("camp-description").textContent =
            campData.description;

        // WAIVER

        document.getElementById("waiver-text").textContent =
            campData.waiverText;

        // FOOTER

        document.getElementById("footer-title").textContent =
            campData.footerTitle;

        document.getElementById("footer-text").textContent =
            campData.footerText;

        // AGE GROUPS

        const ageSelect = document.getElementById("age-group");

        campData.ageGroups.forEach(age => {

            const option = document.createElement("option");

            option.value = age;
            option.textContent = age;

            ageSelect.appendChild(option);

        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load camp information. Please refresh the page.";

        message.className = "error";

        submitButton.disabled = true;

    }

}


// SUBMIT REGISTRATION

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    message.textContent = "";
    message.className = "";

    // Check that camp information has loaded

    if (!campData) {

        message.textContent =
            "Camp information is still loading. Please try again.";

        message.className = "error";

        return;

    }

    // Check Formspree configuration

    if (
        !campData.formEndpoint ||
        !campData.formEndpoint.startsWith("https://formspree.io/f/") ||
        campData.formEndpoint.includes("YOUR_FORM_ID")
    ) {

        message.textContent =
            "Registration is not configured yet. Please contact the camp organizer.";

        message.className = "error";

        return;

    }

    // Disable submission while processing

    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";

    // Collect form information

    const formData = new FormData(form);

    formData.append("camp_name", campData.title);
    formData.append("camp_date", campData.date);
    formData.append("_subject", "New Hockey Camp Registration");

    try {

        const response = await fetch(campData.formEndpoint, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (!response.ok) {

            throw new Error("Registration submission failed.");

        }

        // Successful submission

        form.reset();

        form.classList.add("hidden");

        document.querySelector(".registration-header")
            .classList.add("hidden");

        const confirmation =
            document.getElementById("confirmation");

        confirmation.classList.remove("hidden");

        document.getElementById("confirmation-details").textContent =
            "Camp: " + campData.title +
            " | Date: " + campData.date;

        confirmation.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Something went wrong. Your registration was not confirmed. Please try again.";

        message.className = "error";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "SUBMIT REGISTRATION";

    }

});


// START WEBSITE

loadCamp();

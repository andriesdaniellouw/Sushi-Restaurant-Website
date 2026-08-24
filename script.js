// NAVIGATION FUNCTION
function goToPage(url) {
    window.location.href = url;
}

// LOAD ANIMATION
window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});

// RESERVATION CONFIRMATION
const form = document.querySelector(".reservation-form");
const btnConfirm = document.getElementById("btn-confirm");

const fields = {
    fullname: document.getElementById("fullname"),
    email: document.getElementById("email"),
    phoneNumber: document.getElementById("phone-number"),
    date: document.getElementById("date"),
    time: document.getElementById("time"),
    guests: document.getElementById("guests")
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm() {

    const nameValid = fields.fullname.value.trim().length >= 2;
    const emailValid = emailPattern.test(fields.email.value.trim());
    const phoneValid = fields.phoneNumber.value.trim().length >= 10;
    const guestsValid = fields.guests.value !== "";
    const dateValid = fields.date.value !== "";
    const timeValid = fields.time.value !== "";

    let dateTimeValid = false;
    if (dateValid && timeValid) {
        const selectedDateTime = new Date(
            `${fields.date.value}T${fields.time.value}`
        );
        dateTimeValid = selectedDateTime > new Date();
    }

    btnConfirm.disabled = !(
        nameValid &&
        emailValid &&
        phoneValid &&
        guestsValid &&
        dateValid &&
        timeValid &&
        dateTimeValid);
}

Object.values(fields).forEach(field => {
    field.addEventListener("input", validateForm);
    field.addEventListener("change", validateForm);
});

form.addEventListener("submit", e => {
    e.preventDefault();
    window.open('confirmation.html', '_self');
});





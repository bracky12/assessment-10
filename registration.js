/* Setup form validation and cookie storage */
window.onload = function () {

    const form = document.getElementById("reg-form");
    const submitBtn = document.getElementById("reg-submit-button");
    const resultDiv = document.getElementById("reg-result-message");

    submitBtn.addEventListener("click", function (event) {

        // Prevent default submit so validation can run
        event.preventDefault();

        checkPasswordMatch();

        // If browser finds no form errors:
        if (form.checkValidity()) {

            writeCookieData(form);

            resultDiv.textContent = "Registration successful!";
            resultDiv.style.color = "green";

        } else {

            resultDiv.textContent = "There are errors. Fix them and try again.";
            resultDiv.style.color = "red";
            form.reportValidity();
        }
    });
};


/*
 Validate that password == verify password
*/
function checkPasswordMatch() {

    const pass = document.getElementById("reg-password-input");
    const verify = document.getElementById("reg-password-verify-input");

    if (pass.value !== verify.value) {
        verify.setCustomValidity("Passwords must match.");
    } else {
        verify.setCustomValidity("");
    }
}


/*
 Write cookies for every input except submit button
*/
function writeCookieData(form) {

    const inputs = form.querySelectorAll("input:not([type='submit'])");

    // First delete previous cookies
    inputs.forEach(input => {
        document.cookie = `${input.id}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
    });

    // Then write new cookies
    inputs.forEach(input => {

        const cookieName = input.id;

        // Radio buttons need special handling
        let cookieValue =
            (input.type === "radio") ?
                (input.checked ? input.value : null) :
                input.value;

        if (!cookieValue) return;

        const exp = new Date();
        exp.setDate(exp.getDate() + 7);

        document.cookie =
            `${cookieName}=${encodeURIComponent(cookieValue)}; expires=${exp.toUTCString()}; path=/`;
    });

    // Submit when done
    form.submit();
}

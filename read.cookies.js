/* Display all cookies on confirmation screen */
function displayCookieValues() {

    const output = document.getElementById("output");
    const cookieString = document.cookie;

    if (!cookieString) {
        output.innerHTML = "<p>No registration data found.</p>";
        return;
    }

    const cookies = cookieString.split(";");

    let html = "<h3>Registration Data:</h3><ul>";

    cookies.forEach(cookie => {

        let [name, value] = cookie.split("=");

        name = name.trim();
        value = decodeURIComponent(value || "");

        html += `<li><strong>${name}:</strong> ${value}</li>`;
    });

    html += "</ul>";

    output.innerHTML = html;
}

window.onload = function () {
    displayCookieValues();
};
/* Function to read cookies and display values on the confirmation page */
const displayCookieValues = function () {

    const output = document.getElementById("output");
    const cookieString = document.cookie;

    if (!cookieString) {
        output.innerHTML = "<p>No registration data found.</p>";
        return;
    }

    const cookies = cookieString.split(";");

    let html = "<h3>Registration Data:</h3><ul>";

    cookies.forEach(cookie => {
        let [name, value] = cookie.split("=");
        name = name.trim();
        value = decodeURIComponent(value || "");
        html += `<li><strong>${name}:</strong> ${value}</li>`;
    });

    html += "</ul>";
    output.innerHTML = html;
};

window.onload = function () {
    displayCookieValues();
};

// Light spam check for Netlify forms.
// Blocks any form sent less than 3 seconds after the page loads.
// Bots fill and send forms instantly; real people take longer.
(function () {
    var MIN_MS = 3000;
    var loadedAt = Date.now();
    var forms = document.querySelectorAll("form[data-netlify]");

    forms.forEach(function (form) {
        form.addEventListener("submit", function (event) {
            if (Date.now() - loadedAt >= MIN_MS) return;
            event.preventDefault();
            var button = form.querySelector('[type="submit"]');
            if (button && button.setCustomValidity) {
                button.setCustomValidity("One moment, please try again.");
                button.reportValidity();
                setTimeout(function () {
                    button.setCustomValidity("");
                }, MIN_MS);
            }
        });
    });
})();

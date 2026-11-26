
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{};:,.?";

const output = document.getElementById("password-output");
const message = document.getElementById("message");

// Generate a cryptographically secure random index.
// Rejection sampling avoids modulo bias.
function secureRandomIndex(max) {

    const random = new Uint32Array(1);

    const limit = Math.floor(
        4294967296 / max
    ) * max;

    do {
        crypto.getRandomValues(random);
    } while (random[0] >= limit);

    return random[0] % max;
}

function generatePassword() {

    output.value = "";

    const length = Number(
        document.getElementById("password-length").value
    );

    if (!Number.isInteger(length) ||
        length < 8 || length > 128) {

        message.textContent =
            "Password length must be between 8 and 128.";

        message.className = "message error";
        return;
    }

    const selected = [];

    if (document.getElementById("uppercase").checked) {
        selected.push(uppercase);
    }

    if (document.getElementById("lowercase").checked) {
        selected.push(lowercase);
    }

    if (document.getElementById("numbers").checked) {
        selected.push(numbers);
    }

    if (document.getElementById("symbols").checked) {
        selected.push(symbols);
    }

    if (selected.length === 0) {

        message.textContent =
            "Select at least one character type.";

        message.className = "message error";
        return;
    }

    const characters = selected.join("");

    let password;

    // Generate until all selected character groups
    // are represented in the password.
    do {

        password = "";

        for (let i = 0; i < length; i++) {

            password += characters[
                secureRandomIndex(characters.length)
            ];
        }

    } while (!selected.every(group =>
        [...password].some(character =>
            group.includes(character)
        )
    ));

    output.value = password;

    message.textContent =
        `${length}-character password generated successfully.`;

    message.className = "message success";
}

async function copyPassword() {

    if (!output.value) {

        message.textContent = "Generate a password first.";
        message.className = "message error";
        return;
    }

    try {

        await navigator.clipboard.writeText(output.value);

        message.textContent =
            "Password copied to clipboard.";

        message.className = "message success";

    } catch {

        message.textContent =
            "Unable to copy. Please copy manually.";

        message.className = "message error";
    }
}

function clearPassword() {

    output.value = "";
    message.textContent = "";
}

document.getElementById("generate-btn")
    .addEventListener("click", generatePassword);

document.getElementById("copy-btn")
    .addEventListener("click", copyPassword);

document.getElementById("clear-btn")
    .addEventListener("click", clearPassword);

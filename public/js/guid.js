
const output = document.getElementById("guid-output");
const message = document.getElementById("message");

function generateGUID() {

    output.value = "";

    const count = Number(
        document.getElementById("guid-count").value
    );

    if (!Number.isInteger(count) ||
        count < 1 || count > 100) {

        message.textContent =
            "Please enter a number between 1 and 100.";

        message.className = "message error";
        return;
    }

    const uppercase =
        document.getElementById("uppercase").checked;

    const braces =
        document.getElementById("braces").checked;

    const noHyphens =
        document.getElementById("no-hyphens").checked;

    const guids = [];

    for (let i = 0; i < count; i++) {

        let guid = crypto.randomUUID();

        if (uppercase) {
            guid = guid.toUpperCase();
        }

        if (noHyphens) {
            guid = guid.replace(/-/g, "");
        }

        if (braces) {
            guid = `{${guid}}`;
        }

        guids.push(guid);
    }

    output.value = guids.join("\n");

    message.textContent =
        `${count} GUID(s) generated successfully.`;

    message.className = "message success";
}

async function copyGUIDs() {

    if (!output.value) {

        message.textContent = "Generate GUIDs first.";
        message.className = "message error";
        return;
    }

    try {

        await navigator.clipboard.writeText(output.value);

        message.textContent = "GUIDs copied to clipboard.";

        message.className = "message success";

    } catch {

        message.textContent =
            "Unable to copy. Please copy manually.";

        message.className = "message error";
    }
}

function clearGUIDs() {

    output.value = "";
    message.textContent = "";
}

document.getElementById("generate-btn")
    .addEventListener("click", generateGUID);

document.getElementById("copy-btn")
    .addEventListener("click", copyGUIDs);

document.getElementById("clear-btn")
    .addEventListener("click", clearGUIDs);


const timestampInput =
    document.getElementById("timestamp-input");

const unit =
    document.getElementById("timestamp-unit");

const result =
    document.getElementById("timestamp-result");

const message =
    document.getElementById("message");

function convertTimestamp() {

    result.textContent = "No data";

    const rawValue = timestampInput.value.trim();
    const value = Number(rawValue);

    if (!rawValue || !Number.isFinite(value)) {

        message.textContent =
            "Please enter a valid timestamp.";

        message.className = "message error";
        return;
    }

    const milliseconds = unit.value === "seconds"
        ? value * 1000
        : value;

    const date = new Date(milliseconds);

    if (Number.isNaN(date.getTime())) {

        message.textContent =
            "Invalid or unsupported timestamp.";

        message.className = "message error";
        return;
    }

    const indiaTime = new Intl.DateTimeFormat("en-IN", {

        timeZone: "Asia/Kolkata",
        dateStyle: "full",
        timeStyle: "long"

    }).format(date);

    const conversion = {
        unixSeconds: date.getTime() / 1000,
        unixMilliseconds: date.getTime(),
        utcTime: date.toUTCString(),
        indiaTime: indiaTime,
        localTime: date.toLocaleString(),
        isoFormat: date.toISOString()
    };

    result.textContent =
        JSON.stringify(conversion, null, 4);

    message.textContent = "Timestamp converted successfully.";

    message.className = "message success";
}

function currentTimestamp() {

    timestampInput.value = unit.value === "seconds"
        ? Math.floor(Date.now() / 1000)
        : Date.now();

    convertTimestamp();
}

function clearTimestamp() {

    timestampInput.value = "";
    result.textContent = "No data";
    message.textContent = "";
}

document.getElementById("convert-btn")
    .addEventListener("click", convertTimestamp);

document.getElementById("current-btn")
    .addEventListener("click", currentTimestamp);

document.getElementById("clear-btn")
    .addEventListener("click", clearTimestamp);

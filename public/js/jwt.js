
const jwtInput = document.getElementById("jwt-input");
const headerOutput = document.getElementById("jwt-header");
const payloadOutput = document.getElementById("jwt-payload");
const analysisOutput = document.getElementById("jwt-analysis");
const message = document.getElementById("message");

// Decode Base64URL and UTF-8 content
function decodeBase64Url(value) {

    if (!/^[A-Za-z0-9_-]+$/.test(value)) {
        throw new Error("Invalid Base64URL content.");
    }

    let base64 = value
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    while (base64.length % 4 !== 0) {
        base64 += "=";
    }

    const bytes = Uint8Array.from(
        atob(base64),
        character => character.charCodeAt(0)
    );

    return new TextDecoder("utf-8", {
        fatal: true
    }).decode(bytes);
}

// Convert JWT NumericDate into a readable date
function formatDate(timestamp) {

    if (!Number.isFinite(timestamp)) {
        return "Not available or invalid";
    }

    const date = new Date(timestamp * 1000);

    return Number.isNaN(date.getTime())
        ? "Invalid timestamp"
        : date.toISOString();
}

function resetResults() {
    headerOutput.textContent = "No data";
    payloadOutput.textContent = "No data";
    analysisOutput.textContent = "No data";
}

function decodeJWT() {

    resetResults();

    try {

        const token = jwtInput.value
            .trim()
            .replace(/^Bearer\s+/i, "");

        if (!token) {
            throw new Error("Please enter a JWT token.");
        }

        if (token.length > 100000) {
            throw new Error("Token exceeds the input limit.");
        }

        const parts = token.split(".");

        if (parts.length !== 3) {
            throw new Error(
                "Expected a three-part JWT."
            );
        }

        const header = JSON.parse(
            decodeBase64Url(parts[0])
        );

        const payload = JSON.parse(
            decodeBase64Url(parts[1])
        );

        if (
            !header || typeof header !== "object" ||
            Array.isArray(header) ||
            !payload || typeof payload !== "object" ||
            Array.isArray(payload)
        ) {
            throw new Error("Invalid JWT structure.");
        }

        headerOutput.textContent =
            JSON.stringify(header, null, 4);

        payloadOutput.textContent =
            JSON.stringify(payload, null, 4);

        const now = Date.now() / 1000;

        let expiryStatus = "No expiration claim";

        if (payload.exp !== undefined) {

            if (!Number.isFinite(payload.exp)) {
                expiryStatus = "Invalid expiration claim";
            } else {
                expiryStatus = now >= payload.exp
                    ? "Expired"
                    : "Not expired";
            }
        }

        let notBeforeStatus = "No not-before claim";

        if (Number.isFinite(payload.nbf)) {
            notBeforeStatus = now < payload.nbf
                ? "Not yet active"
                : "Not-before time reached";
        }

        const analysis = {
            algorithm: header.alg ?? "Not specified",
            tokenType: header.typ ?? "Not specified",
            issuer: payload.iss ?? "Not available",
            audience: payload.aud ?? "Not available",
            subject: payload.sub ?? "Not available",
            issuedAt: formatDate(payload.iat),
            expiresAt: formatDate(payload.exp),
            notBefore: formatDate(payload.nbf),
            expiryStatus,
            notBeforeStatus,
            signatureStatus: "NOT VERIFIED"
        };

        analysisOutput.textContent =
            JSON.stringify(analysis, null, 4);

        message.textContent =
            "JWT decoded successfully. Signature not verified.";

        message.className = "message success";

    } catch (error) {

        resetResults();

        message.textContent =
            "Unable to decode JWT: " + error.message;

        message.className = "message error";
    }
}

// Load a synthetic unsigned JWT for testing
function loadSample() {

    const header = {
        alg: "none",
        typ: "JWT"
    };

    const now = Math.floor(Date.now() / 1000);

    const payload = {
        sub: "demo-user-001",
        name: "Demo User",
        iss: "https://example.com",
        aud: "iam-security-toolkit",
        iat: now,
        exp: now + 3600,
        roles: ["Reader"]
    };

    function encode(value) {
        return btoa(JSON.stringify(value))
            .replace(/\+/g, "-")
            .replace(/\//g, "_")
            .replace(/=+$/, "");
    }

    jwtInput.value =
        `${encode(header)}.${encode(payload)}.`;

    decodeJWT();
}

function clearJWT() {

    jwtInput.value = "";
    message.textContent = "";

    resetResults();
}

document.getElementById("decode-btn")
    .addEventListener("click", decodeJWT);

document.getElementById("sample-btn")
    .addEventListener("click", loadSample);

document.getElementById("clear-btn")
    .addEventListener("click", clearJWT);

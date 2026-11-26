async function checkServerStatus() {


const statusElement =
document.getElementById("server-status");

try {

const response = await fetch("/api/health");

if (!response.ok) {
throw new Error("Server request failed");
}

const data = await response.json();

statusElement.textContent = data.message;

} catch (error) {

statusElement.textContent =
"Unable to connect to the server";

statusElement.style.color = "#ef4444";

}
}

checkServerStatus();
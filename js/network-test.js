const hostName = document.getElementById("host-name");
const communicationPort = document.getElementById("communication-port");
const transmissionProtocol = document.getElementById("transmission-protocol");
const lastLaunched = document.getElementById("last-launched");

hostName.textContent = window.location.hostname;

if (window.location.port) {
    communicationPort.textContent = window.location.port;
} else {
    communicationPort.textContent = "Default Port";
}

transmissionProtocol.textContent =
    window.location.protocol.replace(":", "").toUpperCase();

const previousLaunch = localStorage.getItem("lastLaunch");

if (previousLaunch) {
    lastLaunched.textContent = previousLaunch;
} else {
    lastLaunched.textContent = "First Launch";
}

const currentLaunch = new Date().toLocaleString();

localStorage.setItem("lastLaunch", currentLaunch);
/*
    Assignment: SDC260 5.4 Performance Assessment - Launch Day
    Author: Carrnell Baskerville
    Date: December 12, 2026
    Purpose: Decides whether the command center was opened as a static file (Ground
             Standby Mode) or launched through a local server such as VS Code Live
             Preview (Uplink Mode), and switches the theme and hero text to match. It
             fills in the telemetry (host name, port and protocol), wires the Refresh
             Telemetry button, and saves each launch time in a cookie named lastUplink
             so the previous launch can be shown after a refresh or reload.
*/

/* =========================================
     COOKIE FUNCTIONS
========================================= */

// Saves a cookie that lasts for the given number of days
// (ISO timestamps only use cookie-safe characters, so the value stays readable)
function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
}

// Returns a cookie's value, or an empty string when it does not exist
function getCookie(name) {
    const cookieName = name + "=";
    const cookieArray = document.cookie.split(";");

    for (let cookie of cookieArray) {
        cookie = cookie.trim();

        if (cookie.indexOf(cookieName) === 0) {
            return cookie.substring(cookieName.length);
        }
    }
    return "";
}

// Turns a stored ISO timestamp into readable local date and time
function formatTimestamp(isoText) {
    return new Date(isoText).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "medium"
    });
}

/* =========================================
     ELEMENT REFERENCES
========================================= */

const modeBadge = document.getElementById("modeBadge");
const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");

const connectionStatus = document.getElementById("connectionStatus");
const lastOnline = document.getElementById("lastOnline");

const refreshButton = document.getElementById("refreshButton");
const hostInfo = document.getElementById("hostInfo");
const portInfo = document.getElementById("portInfo");
const protocolInfo = document.getElementById("protocolInfo");
const launchInfo = document.getElementById("launchInfo");

/* =========================================
     LAUNCH DETECTION
========================================= */

// A page served by a local web server loads over HTTP from a local host name.
// A static file opens with the file: protocol and has no host name or port.
const localHosts = ["localhost", "127.0.0.1", "[::1]"];
const isUplink = location.protocol.startsWith("http") && localHosts.includes(location.hostname);

/* =========================================
     TELEMETRY (BOTH MODES)
========================================= */

const hostName = location.hostname || "None (static file, no server)";
const protocolName = location.protocol.replace(":", "").toUpperCase();

let portNumber;

if (location.port) {
    portNumber = location.port;
} else if (location.protocol === "http:") {
    portNumber = "80 (default HTTP port)";
} else if (location.protocol === "https:") {
    portNumber = "443 (default HTTPS port)";
} else {
    portNumber = "None (no server port assigned)";
}

hostInfo.textContent = `Local Host Name: ${hostName}`;
portInfo.textContent = `Current Communication Port: ${portNumber}`;
protocolInfo.textContent = `Current Transmission Protocol: ${protocolName}`;

/* =========================================
     REFRESH BUTTON
========================================= */

refreshButton.addEventListener("click", function () {
    location.reload();
});

/* =========================================
     LAST UPLINK COOKIE
========================================= */

// Read the previous launch before this launch overwrites the cookie
const previousLaunch = getCookie("lastUplink");

if (previousLaunch) {
    lastOnline.textContent = `Previous uplink: ${formatTimestamp(previousLaunch)}`;
}

/* =========================================
     UPLINK MODE OR GROUND STANDBY MODE
========================================= */

if (isUplink) {
    // Switch to the warm Uplink Mode theme
    document.body.classList.add("uplink-mode");
    document.body.classList.remove("standby-mode");

    modeBadge.textContent = "Uplink Mode";
    heroTitle.textContent = "UPLINK ESTABLISHED";
    heroText.textContent = `Satellite link locked on ${hostName}:${location.port || portNumber}. ` +
        "Telemetry is streaming and command authority is confirmed.";
    connectionStatus.textContent = "Online - Uplink Active";

    // Save this launch time, then read it back to confirm the cookie stored it
    setCookie("lastUplink", new Date().toISOString(), 30);
    const storedLaunch = getCookie("lastUplink");

    launchInfo.textContent = storedLaunch
        ? `Last Time Launched: ${formatTimestamp(storedLaunch)}`
        : "Last Time Launched: cookie could not be saved";

} else {
    // Stay in the cool Ground Standby Mode theme
    document.body.classList.add("standby-mode");

    modeBadge.textContent = "Ground Standby Mode";
    heroTitle.textContent = "GROUND STANDBY";
    heroText.textContent = "Awaiting Uplink Authorization... Launch the page through Live Preview to establish an uplink.";
    connectionStatus.textContent = "Offline - Ground Standby";
    launchInfo.textContent = "Last Time Launched: not recorded (static file, no uplink)";
}

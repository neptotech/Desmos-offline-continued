const { app } = require("electron");
const fs = require("fs");
const path = require("path");

const SESSION_FILENAME = "last-session.json";

function getSessionFilePath() {
    return path.join(app.getPath("userData"), SESSION_FILENAME);
}

function readSession() {
    try {
        return fs.readFileSync(getSessionFilePath(), "utf-8");
    } catch (err) {
        return null;
    }
}

function writeSession(json) {
    try {
        const sessionPath = getSessionFilePath();
        fs.mkdirSync(path.dirname(sessionPath), { recursive: true });
        fs.writeFileSync(sessionPath, json, "utf-8");
        return true;
    } catch (err) {
        console.error("[persist-session] Failed to write session:", err);
        return false;
    }
}

function clearSession() {
    try {
        const sessionPath = getSessionFilePath();
        if (fs.existsSync(sessionPath)) fs.unlinkSync(sessionPath);
        return true;
    } catch (err) {
        console.error("[persist-session] Failed to clear session:", err);
        return false;
    }
}

module.exports = {
    readSession,
    writeSession,
    clearSession,
    getSessionFilePath
};

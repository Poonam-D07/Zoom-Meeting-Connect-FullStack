const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {

    const window = new BrowserWindow({
        width: 1200,
        height: 800,

        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    window.loadURL("http://localhost:5173");
}

app.whenReady().then(() => {
    createWindow();
});
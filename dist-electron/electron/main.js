"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const chatIpc_1 = require("./ipc/chatIpc");
function createWindow() {
    const win = new electron_1.BrowserWindow({
        width: 1180,
        height: 760,
        webPreferences: {
            preload: node_path_1.default.join(__dirname, "preload.js"),
        },
    });
    const devUrl = process.env.VITE_DEV_SERVER_URL || "http://localhost:5173";
    if (!electron_1.app.isPackaged) {
        win.loadURL(devUrl);
        win.webContents.openDevTools({ mode: "detach" });
    }
    else {
        win.loadFile(node_path_1.default.join(__dirname, "../../dist/index.html"));
    }
}
electron_1.app.whenReady().then(() => {
    (0, chatIpc_1.registerChatIpc)();
    createWindow();
});

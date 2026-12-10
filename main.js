// Lumi Piano — app Mac (Electron)
// Pilote le Light Guide des claviers Komplete Kontrol S MK2 (HID) et reçoit les notes en MIDI.
// Protocole LED d'après le projet libre SynthesiaKontrol (github.com/ojacques/SynthesiaKontrol).
const { app, BrowserWindow, ipcMain, session, shell } = require('electron');
const path = require('path');

let HID = null;
try { HID = require('node-hid'); } catch (e) { console.error('node-hid indisponible :', e.message); }

const VID = 0x17cc; // Native Instruments
const MODELS = {
  0x1610: ['Komplete Kontrol S49 MK2', 49, 36],
  0x1620: ['Komplete Kontrol S61 MK2', 61, 36],
  0x1630: ['Komplete Kontrol S88 MK2', 88, 21],
};
// Teinte MK2 par note : Do rouge, Ré orange, Mi jaune, Fa vert, Sol cyan, La bleu, Si violet
const HUE = [1, 1, 2, 2, 5, 7, 7, 9, 9, 11, 11, 13];

let kb = null;
let lastTry = 0;

function openKb() {
  if (kb || !HID) return kb;
  if (Date.now() - lastTry < 3000) return null;
  lastTry = Date.now();
  let devs = [];
  try { devs = HID.devices().filter(d => d.vendorId === VID && MODELS[d.productId]); } catch (e) { return null; }
  for (const d of devs) {
    const [name, n, low] = MODELS[d.productId];
    try {
      const dev = new HID.HID(d.path);
      dev.write([0xa0, 0x00, 0x00]);
      dev.write([0x81, ...new Array(n).fill(0)]);
      dev.on('error', () => { kb = null; });
      kb = { dev, name, n, low };
      return kb;
    } catch (e) { /* interface suivante */ }
  }
  return null;
}

function write(buf) {
  if (!kb) return;
  try { kb.dev.write([0x81, ...buf]); }
  catch (e) { try { kb.dev.close(); } catch (_) {} kb = null; }
}

function clear() { if (kb) write(new Array(kb.n).fill(0)); }

ipcMain.on('lights', (_e, keys) => {
  if (!openKb()) return;
  const buf = new Array(kb.n).fill(0);
  for (const [note, br, hue] of keys || []) {
    const k = note - kb.low;
    const h = hue != null ? hue : HUE[((note % 12) + 12) % 12];
    if (k >= 0 && k < kb.n) buf[k] = (h << 2) | Math.max(0, Math.min(3, br | 0));
  }
  write(buf);
});
ipcMain.handle('kstatus', () => { openKb(); return kb ? kb.name : null; });

function createWindow() {
  const win = new BrowserWindow({
    width: 1366, height: 860, minWidth: 900, minHeight: 600,
    backgroundColor: '#0b0920', title: 'Lumi Piano', titleBarStyle: 'hiddenInset',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false },
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}

app.whenReady().then(() => {
  const allowed = ['midi', 'midiSysex', 'media', 'audioCapture'];
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(allowed.includes(perm)));
  session.defaultSession.setPermissionCheckHandler((_wc, perm) => allowed.includes(perm));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('before-quit', clear);
app.on('window-all-closed', () => { clear(); app.quit(); });

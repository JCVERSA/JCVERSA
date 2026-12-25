import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
const url = process.argv[2] ?? 'http://127.0.0.1:8091/banner.html';
const out = process.argv[3] ?? 'anatomy-renders/frames';
const seconds = Number(process.argv[4] ?? 5);
const fps = 15;
const port = 9333;
mkdirSync(out, { recursive: true });
const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, '--remote-allow-origins=*',
  '--user-data-dir=/tmp/anatomy-profile-capture', 'about:blank'
], { stdio: 'ignore' });
let socket;
try {
  let version;
  for (let i = 0; i < 80; i++) {
    try { version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; }
    catch { await sleep(100); }
  }
  if (!version) throw new Error('Chrome remote debugging did not start');
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let nextId = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    }
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params }));
  });
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1200, height: 410, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url });
  await sleep(1300);
  // Reset the typing tour to a clean start, then record a complete loop.
  await call('Runtime.evaluate', { expression: `(() => { const stage=document.querySelector('.iso-stage'); stage.scrollIntoView(); return true; })()` });
  await sleep(120);
  const total = Math.round(seconds * fps);
  for (let i = 0; i < total; i++) {
    const shot = await call('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
    writeFileSync(`${out}/frame-${String(i).padStart(4, '0')}.png`, Buffer.from(shot.data, 'base64'));
    await sleep(1000 / fps);
  }
  console.log(`Captured ${total} frames at ${fps} FPS (${seconds}s) to ${out}`);
} finally {
  try { socket?.close(); } catch {}
  chrome.kill('SIGKILL');
}

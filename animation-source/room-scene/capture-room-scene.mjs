import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const fps = 10;
const seconds = 30;
const frames = fps * seconds;
const width = 864;
const height = 504;
const port = 9335;
const source = resolve(import.meta.dirname, '../../jcv_room_scene.svg');
const output = resolve(import.meta.dirname, '../../jcv_room_scene.gif');
const frameDir = '/tmp/jcv-room-scene-frames';
rmSync(frameDir, { recursive: true, force: true });
mkdirSync(frameDir, { recursive: true });

const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--force-prefers-reduced-motion=no-preference', `--remote-debugging-port=${port}`,
  '--remote-allow-origins=*', `--user-data-dir=/tmp/jcv-room-capture-${process.pid}`, 'about:blank',
], { stdio: 'ignore' });
let socket;
try {
  let version;
  for (let i = 0; i < 100; i++) {
    try { version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; }
    catch { await sleep(100); }
  }
  if (!version) throw new Error('Chrome remote debugging did not start.');
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const task = pending.get(message.id);
    pending.delete(message.id);
    message.error ? task.reject(new Error(message.error.message)) : task.resolve(message.result);
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await call('Emulation.setDefaultBackgroundColorOverride', { color: { r: 11, g: 10, b: 25, a: 1 } });
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await call('Page.navigate', { url: pathToFileURL(source).href });

  let ready = false;
  for (let i = 0; i < 100; i++) {
    const state = await call('Runtime.evaluate', {
      expression: 'document.readyState === "complete" && !!document.querySelector("svg")',
      returnByValue: true,
    });
    if (state.result?.value) { ready = true; break; }
    await sleep(50);
  }
  if (!ready) throw new Error('The SVG scene did not finish loading.');
  const motion = await call('Runtime.evaluate', {
    expression: 'matchMedia("(prefers-reduced-motion: reduce)").matches === false && document.getAnimations().some(a => a.playState === "running")',
    returnByValue: true,
  });
  if (!motion.result?.value) throw new Error('CSS animation is not running in the capture browser.');

  const start = Date.now();
  for (let i = 0; i < frames; i++) {
    const shot = await call('Page.captureScreenshot', {
      format: 'png', fromSurface: true, captureBeyondViewport: false, omitBackground: false,
    });
    writeFileSync(`${frameDir}/frame-${String(i).padStart(4, '0')}.png`, Buffer.from(shot.data, 'base64'));
    const remaining = (i + 1) * 1000 / fps - (Date.now() - start);
    if (remaining > 0) await sleep(remaining);
  }
  console.log(`Captured ${frames} frames (${seconds}s at ${fps} FPS) to ${frameDir}`);

  const ffmpeg = spawn('/usr/bin/ffmpeg', [
    '-y', '-framerate', String(fps), '-i', `${frameDir}/frame-%04d.png`,
    '-filter_complex', 'fps=10,split[s0][s1];[s0]palettegen=max_colors=64:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3',
    '-loop', '0', output,
  ], { stdio: 'inherit' });
  const exit = await new Promise((resolve, reject) => {
    ffmpeg.once('error', reject);
    ffmpeg.once('exit', (code) => resolve(code));
  });
  if (exit !== 0) throw new Error(`FFmpeg failed with exit code ${exit}.`);
  console.log(`Wrote ${output}`);
} finally {
  try { socket?.close(); } catch {}
  chrome.kill('SIGKILL');
}

// Input regressions using the real game handlers. Run: node tools/test-controls.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const events = {}, canvasEvents = {}, mediaEvents = {};
const listen = target => (name, fn) => (target[name] ||= []).push(fn);
const emit = (target, name, e = {}) => (target[name] || []).forEach(fn => fn(e));
const ctx = new Proxy({}, { get: (o, p) => o[p] || (() => {}), set: (o, p, v) => (o[p] = v, true) });
const canvas = { getContext: () => ctx, addEventListener: listen(canvasEvents), getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 540 }) };
const document = { getElementById: () => canvas, addEventListener: listen(events), hidden: false };
const pad = { index: 0, axes: [0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) };
const sandbox = vm.createContext({ document, window: {}, navigator: { getGamepads: () => [pad] },
  addEventListener: listen(events), requestAnimationFrame() {}, setTimeout: f => f(),
  localStorage: { getItem: () => null, setItem() {} },
  matchMedia: () => ({ matches: false, addEventListener: listen(mediaEvents) }) });
const run = code => vm.runInContext(code, sandbox);
run(['audio.js', 'game.js', 'stages.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n'));
// Exercise the actual orientation handler embedded in index.html as well.
const inline = fs.readFileSync('index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
run(inline);
for (const state of ['play', 'bonus', 'walk']) {
  run(`state = '${state}'; paused = false; trans = null;`);
  emit(events, 'keydown', { key: 'p', repeat: false });
  assert.equal(run('paused'), true, state + ': P pauses');
  emit(events, 'keydown', { key: 'p', repeat: true });
  assert.equal(run('paused'), true, state + ': holding P keeps pause');
  emit(events, 'keydown', { key: 'Escape', repeat: false });
  assert.equal(run('paused'), false, state + ': Escape resumes');
  pad.buttons[9].pressed = true; run('pollPads()');
  assert.equal(run('paused'), true, state + ': controller Start pauses');
  run('pollPads()');
  assert.equal(run('paused'), true, state + ': holding Start keeps pause');
  pad.buttons[9].pressed = false; run('pollPads()');
  pad.buttons[9].pressed = true; run('pollPads()');
  assert.equal(run('paused'), false, state + ': Start resumes');
  pad.buttons[9].pressed = false; run('pollPads()');
  document.hidden = true; emit(events, 'visibilitychange');
  assert.equal(run('paused'), true, state + ': background pauses');
  document.hidden = false; emit(events, 'visibilitychange');
  assert.equal(run('paused'), true, state + ': foreground waits for player');
  const before = run('opts.music');
  emit(canvasEvents, 'pointerdown', { clientX: 480, clientY: 206, button: 0 });
  assert.equal(run('opts.music'), (before + 1) % 3, state + ': paused music setting works');
  assert.equal(run('paused'), true, state + ': setting keeps pause');
  run('paused = false'); emit(mediaEvents, 'change', { matches: true });
  assert.equal(run('paused'), true, state + ': rotate overlay pauses');
  run('paused = false'); emit(events, 'blur');
  assert.equal(run('paused'), true, state + ': focus loss pauses');
  console.log('PASS pause controls: ' + state);
}
run("state = 'walk'; wk = makeWalk(); paused = true; t = 100; keys.ArrowRight = true;");
const x = run('wk.x'); run('loop()');
assert.equal(run('t'), 100, 'paused garden clock stops');
assert.equal(run('wk.x'), x, 'paused garden movement stops');
console.log('PASS paused garden clock and movement');
// Letters typed with Shift or Caps Lock are the same keys.
run("state = 'play'; paused = false; trans = null;");
for (const key of ['w', 'Shift']) emit(events, 'keydown', { key, repeat: false });
emit(events, 'keyup', { key: 'W' }); emit(events, 'keyup', { key: 'Shift' });
assert.ok(!run('keys.w'), 'W released during a Shift dash is released');
emit(events, 'keydown', { key: 'D', repeat: false });
assert.equal(run('keys.d'), true, 'Caps Lock D steers right');
emit(events, 'keyup', { key: 'D' });
assert.ok(!run('keys.d'), 'Caps Lock D is released');
console.log('PASS letter keys do not stick after a Shift dash');
// A key held while the window loses focus, or the tab is hidden, is let go.
for (const leave of ['blur', 'visibilitychange']) {
  run("state = 'play'; paused = false;"); emit(events, 'keydown', { key: 'ArrowUp', repeat: false });
  assert.equal(run('keys.ArrowUp'), true);
  document.hidden = leave === 'visibilitychange'; emit(events, leave); document.hidden = false;
  assert.equal(run('keys.ArrowUp'), false, leave + ': held key is released');
}
console.log('PASS held keys are released on focus loss');
// Hiding the tab silences every player; coming back resumes the sound.
run(`var log = [], mk = n => ({ pause: () => log.push(n) });
  ac = { state: 'running', suspend: () => log.push('suspend'), resume: () => log.push('resume') };
  mEl = [mk('m0'), mk('m1')]; voiceEl = mk('voice'); ambEl = mk('amb'); wxEl = mk('wx');`);
document.hidden = true; emit(events, 'visibilitychange');
assert.equal(run('log.join()'), 'suspend,m0,m1,voice,amb,wx', 'hidden tab is silent');
document.hidden = false; emit(events, 'visibilitychange');
assert.equal(run('log.pop()'), 'resume', 'sound resumes with the tab');
run('ac = mEl = voiceEl = ambEl = wxEl = null');
console.log('PASS hidden tab is silent');
// Title Settings: Escape, Enter, Space and gamepad A close the panel and start nothing; other keys leave the menu alone.
run("state = 'title'; paused = false; trans = null; sel = 0; easy = false;");
for (const key of ['Escape', 'Enter', ' ']) {
  run('settingsOpen = true'); emit(events, 'keydown', { key, repeat: false });
  assert.equal(run('settingsOpen || !!trans'), false, JSON.stringify(key) + ' only closes Settings');
}
run('settingsOpen = true'); pad.buttons[0].pressed = true; run('pollPads()'); pad.buttons[0].pressed = false; run('pollPads()');
assert.equal(run('settingsOpen || !!trans'), false, 'gamepad A only closes Settings');
run('settingsOpen = true'); for (const key of ['ArrowDown', 'e', '2']) emit(events, 'keydown', { key, repeat: false });
assert.equal(run('settingsOpen && sel === 0 && !easy && !trans'), true, 'menu keys wait behind Settings');
run('settingsOpen = false');
console.log('PASS title Settings panel keys');
// 2 Devices: every way of pausing on the guest asks the host, and the host listens wherever there is something to pause.
run(fs.readFileSync('net.js', 'utf8').replace(/^(const|let) /gm, 'var ') + "\nvar sent = []; net.sendR = s => sent.push(s); var dc = { label: 'x' }; setupChannel(dc, {}); net.sendR = s => sent.push(s);");
for (const state of ['play', 'bonus', 'walk']) {
  run(`state = '${state}'; paused = false; trans = null; mode = 'guest'; sent = [];`);
  emit(events, 'keydown', { key: 'p', repeat: false }); emit(events, 'keydown', { key: 'Escape', repeat: false });
  pad.buttons[9].pressed = true; run('pollPads()'); pad.buttons[9].pressed = false; run('pollPads()');
  emit(canvasEvents, 'pointerdown', { clientX: 920, clientY: 506, button: 0 });
  assert.equal(run('sent.join()'), Array(4).fill('{"p":2}').join(), state + ': guest asks the host to pause');
  assert.equal(run('paused'), false, state + ': guest waits for the host');
  run("mode = 'host'; net.role = 'host'; dc.onmessage({ data: sent[0] })");
  assert.equal(run('paused'), true, state + ': host pauses for the guest');
  run("dc.onmessage({ data: sent[0] }); mode = 'solo'; net.role = null;");
  assert.equal(run('paused'), false, state + ': and resumes');
}
console.log('PASS 2 Devices guest pause');

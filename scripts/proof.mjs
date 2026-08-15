import { chromium } from 'playwright';
import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('proof', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });

async function page(context) {
  const p = await context.newPage();
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  return p;
}

const still = await browser.newContext({ viewport: { width: 1280, height: 720 } });
const p = await page(still);
await p.screenshot({ path: 'proof/title.png' });
await p.mouse.click(640, 359);
await p.mouse.move(300, 344);
await p.screenshot({ path: 'proof/mode-select.png' });

await p.evaluate(() => {
  const m = window.__meltdown;
  m.startGame('containment', 'medium');
  m.setMoney(5000);
  const layout = [
    ['stutter',2,15,0], ['forge',4,15,0], ['arc',6,15,1], ['sink',8,15,0],
    ['rime',10,15,0], ['bloom',14,12,1], ['flak',18,16,0], ['lance',22,11,1],
    ['arc',28,8,0], ['arc',28,12,0], ['arc',28,16,0], ['arc',28,20,0],
    ['arc',34,22,1], ['sink',36,22,0], ['forge',38,22,0]
  ];
  for (const x of layout) m.placeTower(...x);
  const snap=m.snapshot();
  m.setHeat(snap.towers[0].id,99.8);
  m.setHeat(snap.towers[2].id,84);
  m.setHeat(snap.towers[4].id,5);
  m.selectTower(snap.towers[2].id);
  m.startWave();
  for(let i=0;i<14;i++)m.spawnUnit(i%5===0?'drift':i%3===0?'hulk':'mote',i%2?'top':'left');
  m.step(1);
});
await p.screenshot({ path: 'proof/gameplay.png' });
await p.evaluate(() => { const m=window.__meltdown;m.startGame('suddendeath');m.setLives(1);m.spawnUnit('sprint','left');m.step(700); });
await p.screenshot({ path: 'proof/game-over.png' });
await still.close();

async function record(name, setup, action, ms) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: 'proof/.video', size: { width: 1280, height: 720 } } });
  const q = await page(context);
  await q.evaluate(setup);
  await q.evaluate(action);
  await q.waitForTimeout(ms);
  const video = q.video();
  await q.close();
  const path = await video.path();
  await copyFile(path, `proof/${name}.webm`);
  await context.close();
}

await record('heat', () => {
  const m=window.__meltdown;m.startGame('containment','medium');m.setMoney(3000);
  m.placeTower('stutter',2,16,0);m.placeTower('forge',4,16,0);m.placeTower('stutter',6,16,1);m.placeTower('sink',8,16,0);m.placeTower('arc',10,16,0);
  const a=m.snapshot().towers;m.setHeat(a[0].id,22);m.setHeat(a[2].id,58);m.setHeat(a[4].id,78);m.selectTower(a[0].id);
  for(let i=0;i<24;i++)m.spawnUnit(i%7===0?'hulk':'mote','left');
}, () => window.__meltdown.setAutoStep(true), 7500);

await record('siege', () => {
  const m=window.__meltdown;m.startGame('containment','medium');m.setMoney(5000);
  for(const x of [['arc',8,8,0],['arc',8,12,0],['arc',8,16,0],['arc',8,20,0],['arc',8,24,0],['bloom',14,15,0],['flak',20,12,0],['sink',17,15,0],['forge',12,15,0]])m.placeTower(...x);
  m.setLives(3);for(let i=0;i<18;i++)m.spawnUnit(i%4===0?'drift':i%3===0?'sprint':'mote',i%2?'top':'left');
  m.selectTower(m.snapshot().towers[6].id);
}, () => {
  const m=window.__meltdown;m.setAutoStep(true);
  setTimeout(()=>{m.setMoney(5000);m.placeTower('arc',24,18,1)},1800);
  setTimeout(()=>{const t=m.snapshot().towers.find(x=>x.col===8&&x.row===16);if(t)m.sellTower(t.id)},3800);
}, 7500);

await browser.close();

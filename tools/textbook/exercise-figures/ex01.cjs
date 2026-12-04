const { browser, button, comparison, explorer, files, panel, sequence } = require('./components.cjs');

const scaffold = [
  ['src', [['App.tsx'], ['main.tsx']]],
  ['index.html'],
  ['package.json'],
];

function installation(installed) {
  const entries = [['src', []], ['index.html'], ['package.json']];
  if (installed) {
    entries.unshift(['node_modules', [], true]);
    entries.splice(-1, 0, ['package-lock.json', null, true]);
  }
  return `${explorer(files([['ex01', entries]]))}
    <div class="window editor"><h3>package.json <small>dependencies（抜粋）</small></h3>
    <ul class="package-keys">${installed ? '<li><span class="changed">bootstrap</span></li>' : ''}
      <li>react</li><li>react-dom</li></ul></div>`;
}

function vite(title, count, { clicked = false, edited = false } = {}) {
  return browser(title, button(`count is ${count}`, 'vite-count', { pressed: clicked }),
    `vite-title${edited ? ' changed' : ''}`);
}

module.exports = {
  'ex01-13-comparison': `<div class="scaffold">${comparison(
    explorer(files([['ex01', []]])),
    explorer(files([['ex01', scaffold]])),
    { beforeLabel: 'Before（作成前）', afterLabel: 'After（作成後）', action: 'プロジェクト<br>を作成' },
  )}</div>`,
  'ex01-14-comparison': `<div class="installation">${comparison(installation(false), installation(true), {
    beforeLabel: 'Before（導入前）', afterLabel: 'After（導入後）', action: 'ライブラリ<br>を導入',
    note: '<code>npm install</code> → <code>npm install bootstrap</code>',
  })}</div>`,
  'ex01-15-comparison': `<div class="vite-sequence">
    <p class="figure-note">表示領域の抜粋</p>
    ${sequence([
    panel('Before（操作前）', vite('Vite + React', 0)),
    panel('操作後・修正前', vite('Vite + React', 1, { clicked: true })),
    panel('After（修正後）', vite('はじめてのReact', 1, { edited: true })),
  ], ['ボタンを<br>1回<br>クリック', '<code>App.tsx</code><br>を編集<br>して保存'], '')}
    <p class="figure-note afterward">保存すると、ブラウザーを再読み込みせずに見出しが変わります。</p></div>`,
};

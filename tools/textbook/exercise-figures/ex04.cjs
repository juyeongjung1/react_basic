const { arrow, browser, button, comparison, panel, table } = require('./components.cjs');

const apiAddress = 'http://127.0.0.1:3001';
const apiPath = '/api/employees';
const endpoint = apiAddress + apiPath;
const excerpt = '画面イメージ（対象画面のみ抜粋）';
const fetchLabel = '社員一覧を取得';
const retryLabel = '再取得';
const resetLabel = '表示を初期化';
const errorMessage = '社員情報の取得に失敗しました。';
const employees = [
  { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
  { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
  { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
  { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false },
];
const headings = ['社員番号', '氏名', '部署', '在席状況'];
const rows = employees.map(({ id, name, department, isAtDesk }) => [
  id,
  name,
  department,
  isAtDesk ? '<span class="text-success fw-bold">在席中</span>' : '<span class="text-danger fw-bold">離席中</span>',
]);

function diagram(body, note = excerpt) {
  return `<div class="api-exercises"><p class="figure-note">${note}</p>${body}</div>`;
}

function tool(title, content, kind) {
  return `<section class="window api-tool ${kind}">
    <h3>${title}</h3><div class="api-tool-body">${content}</div>
  </section>`;
}

function apiTerminal(content) {
  return tool('ターミナル（ex4-api）', content, 'api-terminal');
}

function startTerminal() {
  return apiTerminal(`<p><code class="changed">npm start</code></p>
    <p class="api-start-output changed"><code>REST API:<br>${apiAddress}<wbr>${apiPath}</code></p>`);
}

function employeeList(exercise, { loaded = false, count, error = false, pressed = false, resetPressed = false, mark = false } = {}) {
  const data = loaded ? rows : [];
  const alert = error ? `<p class="api-alert changed" role="alert">${errorMessage}</p>` : '';
  const label = exercise === 3 ? fetchLabel : retryLabel;
  const reset = exercise === 4 ? button(resetLabel, 'secondary', { pressed: resetPressed }) : '';
  const grid = table(headings, data, mark && loaded);
  return browser('社員一覧', `${alert}<div class="button-row">${reset}${button(label, 'primary', { pressed })}</div>
    <p><span${mark ? ' class="changed"' : ''}>取得件数：${count ?? data.length + '件'}</span></p>
    ${mark && !loaded ? `<div class="api-empty-table changed">${grid}</div>` : grid}`,
  '', { address: `/exercise-4-${exercise}` });
}

function consoleOutput(loaded) {
  if (!loaded) {
    return tool('開発者ツール　コンソール', '', 'api-console');
  }
  const records = employees.map(({ id, name, department, isAtDesk }, i) =>
    `${i}: {id: ${id}, name: ${JSON.stringify(name)},\n    department: ${JSON.stringify(department)},\n    isAtDesk: ${isAtDesk}}`).join('\n');
  return tool('開発者ツール　コンソール', `<div class="api-console-result changed">
    <p>▼ Array(${employees.length})</p><pre>${records}</pre><p>取得件数： ${employees.length}</p>
  </div>`, 'api-console');
}

function fetchScreen(loaded) {
  return browser('社員情報の取得', `<p>取得した社員情報は、ブラウザーのコンソールに表示されます。</p>
    <div class="button-row">${button(fetchLabel, 'primary', { pressed: true })}</div>`,
  '', { address: '/exercise-4-2' }) + consoleOutput(loaded);
}

const employeeJson = employees.map(({ id, name, department, isAtDesk }) =>
  `  {"id": ${id}, "name": ${JSON.stringify(name)},\n   "department": ${JSON.stringify(department)},\n   "isAtDesk": ${isAtDesk}}`).join(',\n');

const network = tool('ネットワーク（Network）', `
  <dl class="api-network-fields changed">
    <dt>Request URL</dt><dd>Reactの <code>Local</code> のURL + <code>${apiPath}</code></dd>
    <dt>Request Method</dt><dd><code>GET</code></dd>
    <dt>Status Code</dt><dd><code>200</code></dd>
  </dl>`, 'api-network');

function apiView() {
  const before = `<div class="api-operation">
    ${apiTerminal('<p>起動前</p>')}
    ${browser('', '<p>接続できない状態（概念図）</p>', '', { address: endpoint })}
  </div>`;
  const after = `<div class="api-operation">
    ${startTerminal()}
    ${browser('', `<pre class="api-json changed">[\n${employeeJson}\n]</pre>`, '', { address: `<span class="changed">${endpoint}</span>` })}
  </div>`;
  return diagram(`<div class="vertical-flow">${comparison(before, after, {
    beforeLabel: 'Before（REST API起動前）',
    afterLabel: 'After（REST API起動後）',
    action: '同じURLを開く',
  })}</div>`, 'REST APIの起動とJSON表示（画面イメージ）');
}

function fetchSequence() {
  return diagram(`<div class="comparison">
    ${panel('1. 初期状態', employeeList(3, { pressed: true }))}
    ${arrow()}
    ${panel('2. 1回目の取得後', employeeList(3, { loaded: true, mark: true }))}
  </div>
  <div class="api-repeat">
    ${arrow('もう一度［社員一覧を取得］をクリック')}
    ${panel('3. 2回目の取得後', employeeList(3, { loaded: true, mark: true }))}
  </div>`, `${excerpt}<br>初期状態で［社員一覧を取得］をクリック`);
}

function recoverySequence() {
  const stop = apiTerminal('<p>APIを停止する</p><p><kbd class="changed">Ctrl + C</kbd></p>');
  return diagram(`<div class="comparison">
    ${panel('1. API起動中', employeeList(5, { loaded: true, pressed: true }) + stop)}
    ${arrow()}
    ${panel('2. API停止後に［再取得］', employeeList(5, { error: true, pressed: true, mark: true }))}
  </div>
  <div class="api-operation api-follow-up">
    <div>${startTerminal()}${arrow('再起動後、同じ画面で［再取得］')}</div>
    ${panel('3. 復旧後', employeeList(5, { loaded: true, mark: true }))}
  </div>`, `${excerpt}<br>Reactの開発サーバーは起動したまま、ブラウザーは再読み込みせずに確認する。`);
}

module.exports = {
  'ex04-41-comparison': apiView(),
  'ex04-42-comparison': diagram(comparison(fetchScreen(false), fetchScreen(true), {
    beforeCallout: '［社員一覧を取得］を押した後も、コンソールに取得結果は表示されません。',
  }),
    `${excerpt}<br>コンソールの記録をクリアし、［社員一覧を取得］を1回クリック。Afterは配列を展開した例。`),
  'ex04-43-comparison': diagram(comparison(
    employeeList(3, { pressed: true, count: '未設定' }),
    employeeList(3, { pressed: true, loaded: true, mark: true }),
  ), `${excerpt}<br>両方で［社員一覧を取得］を1回クリック`),
  'ex04-43-states': fetchSequence(),
  'ex04-44-comparison': diagram(comparison(
    employeeList(4),
    employeeList(4, { loaded: true, mark: true }),
  ), `${excerpt}<br>画面を開く（ボタン操作なし）`),
  'ex04-44-states': diagram(`<div class="comparison">
    ${panel('1. 自動取得後', employeeList(4, { loaded: true, resetPressed: true }))}
    ${arrow()}
    ${panel('2. 表示の初期化後', employeeList(4, { pressed: true, mark: true }),
      '一覧を空にします。APIへの通信は発生しません。')}
  </div>
  <div class="api-repeat">${arrow('［再取得］をクリック')}</div>
  <div class="comparison">
    ${panel('再取得時の通信', network)}
    ${arrow('', true)}
    ${panel('3. 再取得後', employeeList(4, { loaded: true, mark: true }))}
  </div>`, `${excerpt}<br>自動取得後、［表示を初期化］をクリック。続けて［再取得］をクリック。`),
  'ex04-45-comparison': diagram(comparison(
    employeeList(5, { loaded: true, pressed: true }),
    employeeList(5, { error: true, pressed: true, mark: true }),
    {
      beforeCallout: '再取得は失敗しています。先に取得した4件が表示されたままです。',
      afterCallout: '失敗の案内を表示し、一覧を0件にします。',
    },
  ), `${excerpt}<br>両方とも4件表示させた後、ex4-apiを停止して［再取得］を1回クリック。`),
  'ex04-45-states': recoverySequence(),
};

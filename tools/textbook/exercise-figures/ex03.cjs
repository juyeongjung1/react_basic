const { arrow, browser, button, comparison, panel } = require('./components.cjs');

const excerpt = '対象画面のみ抜粋／URLのパスを表示';
const employees = [
  [101, '田中 太郎', '開発部'],
  [102, '鈴木 花子', '総務部'],
  [103, '佐藤 健一', '営業部'],
  [104, '伊藤 美咲', '開発部'],
];
const pages = {
  home: { suffix: '', title: 'ホーム', body: '社員管理システムへようこそ。' },
  list: { suffix: '/employees', title: '社員一覧' },
  guide: { suffix: '/guide', title: 'ご利用案内', body: 'このシステムでは社員情報を確認できます。' },
  fallback: { suffix: '/employees', title: '', body: '対象の画面はまだ設定されていません。' },
  detail: { suffix: '/employees/', title: '社員詳細' },
  register: { suffix: '/employees/new', title: '社員登録' },
};

function cards(n, action, marked) {
  return `<div class="employee-cards${marked ? ' changed' : ''}">${employees.map(([id, name, department]) => `
    <div class="employee-card"><h4>${name}</h4><p>部署：${department}</p><p>社員番号：${id}</p>
    ${n >= 5 ? button('詳細', 'small-outline', { pressed: action === id }) : ''}</div>`).join('')}</div>`;
}

function layout(active, { linked, showLinkColor, markLayout, action }) {
  const outlined = markLayout ? ' route-region-change' : '';
  const nav = ['home', 'list', 'guide'].map(view => {
    const classes = [showLinkColor ? 'route-link' : '', linked && active === view ? 'active' : '', action === view ? 'changed' : ''];
    return `<span class="${classes.filter(Boolean).join(' ')}">${pages[view].title}</span>`;
  }).join('');
  return {
    header: `<div class="route-header${outlined}">社員管理システム</div><div class="route-menu${outlined}">${nav}</div>`,
    footer: `<div class="route-footer${outlined}">社員管理システム</div>`,
  };
}

function screen(n, view, {
  shell = n >= 3, linked = n >= 4, markLayout = false, markAddress = false,
  markTitle = false, markCards = false, empty = false, action = '', id = '',
} = {}) {
  const data = pages[view];
  const base = `/exercise-3-${n}${n === 1 ? '' : data.suffix}`;
  const address = markAddress && !id ? `<span class="changed">${base}</span>` : base;
  const markedId = markAddress && id ? `<span class="changed">${id}</span>` : id;
  const active = ['register', 'detail'].includes(view) ? 'list' : view;
  const Chrome = shell ? layout(active, { linked, showLinkColor: n >= 4, markLayout, action }) : {};
  let body = data.body ? `<p>${data.body}</p>` : '';
  if (view === 'list' && !empty) {
    body = (n === 6 ? `<div class="button-row">${button('社員登録', 'primary', { pressed: action === 'register' })}</div>` : '') + cards(n, action, markCards);
  } else if (view === 'detail') {
    body = `<p>社員番号：${markedId}</p>
      <p class="route-alert">この演習では、URLから社員番号を取得する処理を確認します。</p>
      <div class="button-row">${button('社員一覧へ戻る', 'secondary')}</div>`;
  } else if (view === 'register') {
    body = `<p class="route-alert">この演習では、社員登録処理は行わず、画面遷移のみを確認します。</p>
      <div class="button-row">${button('登録', 'primary', { pressed: action === 'save' })}${button('キャンセル', 'secondary')}</div>`;
  }
  return browser(data.title, body, markTitle ? 'changed top-title' : '', { address: address + markedId, ...Chrome });
}

function compare(before, after, note = '') {
  return `<div class="route-exercises">${comparison(before, after, { note: [excerpt, note].filter(Boolean).join('<br>') })}</div>`;
}

function direct(n, action) {
  return `<div class="route-exercises"><p class="figure-note">${excerpt}<br>${action}</p>
    <div class="route-direct">${['home', 'list', 'guide'].map(view => panel(pages[view].title,
      screen(n, view, { markAddress: true, markTitle: true }))).join('')}</div></div>`;
}

function transitions(states, actions) {
  return `<div class="route-exercises"><p class="figure-note">${excerpt}<br>完成後の操作順</p>
    <div class="comparison with-action">${states[0]}${arrow(actions[0])}${states[1]}</div>
    <div class="route-turn">↓ ${actions[1]}</div>
    <div class="comparison with-action">${states[3]}${arrow(actions[2], true)}${states[2]}</div>
  </div>`;
}

module.exports = {
  'ex03-31-compare': compare(screen(1, 'list', { empty: true }), screen(1, 'list', { markCards: true })),
  'ex03-32-compare': compare(screen(2, 'fallback'), screen(2, 'list', { markTitle: true }), '両方で同じURLを直接開いた状態'),
  'ex03-32-states': direct(2, 'アドレスバーから直接開く'),
  'ex03-33-compare': compare(screen(3, 'list', { shell: false }), screen(3, 'list', { markLayout: true }), '両方で社員一覧のURLを直接開いた状態'),
  'ex03-33-states': direct(3, 'URLを直接変更'),
  'ex03-34-compare': compare(screen(4, 'home', { linked: false, action: 'list' }),
    screen(4, 'list', { markAddress: true, markTitle: true }), '両方でホームからメニューの［社員一覧］をクリックした結果'),
  'ex03-34-states': `<div class="route-exercises"><p class="figure-note">${excerpt}<br>完成後の操作順</p>
    <div class="route-direct">
      ${panel('ホーム（操作前・戻った後）', screen(4, 'home'))}
      ${panel('［社員一覧］をクリック', screen(4, 'list'))}
      ${panel('次に［ご利用案内］をクリック', screen(4, 'guide'))}
    </div>
    <div class="route-return">${arrow('ホームに戻る　ヘッダーの［社員管理システム］をクリック', true)}</div>
  </div>`,
  'ex03-35-compare': compare(screen(5, 'list', { action: 101 }), screen(5, 'detail', { id: 101, markAddress: true }),
    '両方で田中 太郎の［詳細］をクリックした結果'),
  'ex03-35-states': transitions([
    panel('社員一覧', screen(5, 'list', { action: 101 })),
    panel('田中 太郎の詳細', screen(5, 'detail', { id: 101, markAddress: true })),
    panel('社員一覧に戻る', screen(5, 'list', { action: 102 })),
    panel('鈴木 花子の詳細', screen(5, 'detail', { id: 102, markAddress: true })),
  ], ['田中 太郎の<br>［詳細］', '［社員一覧へ戻る］', '鈴木 花子の<br>［詳細］']),
  'ex03-36-compare': compare(screen(6, 'register', { action: 'save' }),
    screen(6, 'list', { markAddress: true, markTitle: true }),
    '両方で社員登録画面の［登録］をクリックした直後'),
  'ex03-36-states': `<div class="route-exercises"><p class="figure-note">${excerpt}<br>完成後の操作順</p>
    <div class="cycle">${panel('社員一覧', screen(6, 'list'))}
      <div class="cycle-arrows">${arrow('［社員登録］')}${arrow('イベントの<br>［登録］', true)}${arrow('リンクの<br>［キャンセル］', true)}</div>
      ${panel('社員登録', screen(6, 'register'))}</div>
    <p class="figure-note afterward">［登録］で一覧に戻り、再度［社員登録］を開いて［キャンセル］します。どちらも同じ4件の一覧に戻ります。</p></div>`,
};

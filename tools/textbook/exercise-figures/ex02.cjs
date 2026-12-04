const { readFileSync } = require('node:fs');
const path = require('node:path');
const { browser, button, comparison, panel, table } = require('./components.cjs');

const excerpt = '対象画面のみ抜粋';
const workplaces = {
  initial: { image: 'photo1.png', location: '未設定', color: '' },
  office: { image: 'photo2.png', location: '新宿オフィス', color: 'text-primary' },
  remote: { image: 'photo3.png', location: '在宅勤務', color: 'text-danger' },
};

const employeeRows = [
  [101, '田中 太郎', '開発部'],
  [102, '鈴木 花子', '総務部'],
  [103, '佐藤 健一', '営業部'],
  [104, '伊藤 美咲', '開発部'],
];

function buttons(...items) {
  return `<div class="button-row">${items.join('')}</div>`;
}

function operationScreens(steps, threeColumns = false) {
  return `<p class="figure-note">${excerpt}／完成後の操作順</p>
    <div class="operation-screens${threeColumns ? ' three-columns' : ''}">
      ${steps.map(([label, screen], index) => panel(`${index + 1}. ${label}`, screen)).join('')}
    </div>`;
}

function profileScreen(workplace, { changed = false, highlightAll = false, action = '' } = {}) {
  const highlight = changed ? ' changed component-change' : '';
  let picture = '';
  if (workplace) {
    const file = path.join(__dirname, '../../../ex2-question/public/images', workplace.image);
    picture = `<img class="profile${highlight}" src="data:image/png;base64,${readFileSync(file).toString('base64')}" alt="田中 太郎">`;
  }
  const location = `出勤場所：${workplace?.location ?? '未設定'}`;
  return browser('社員情報', `<div${highlightAll ? ' class="changed component-change"' : ''}>${picture}
      <p>氏名：${workplace ? '田中 太郎' : '未設定'}</p><p>部署：${workplace ? '開発部' : '未設定'}</p>
      <p class="${workplace?.color ?? ''}${highlight}">${workplace?.color ? `<strong>${location}</strong>` : location}</p>
    </div><div class="profile-actions"><h4>本日の出勤場所</h4>
      ${buttons(button('オフィス', 'outline', { pressed: action === 'office' }),
        button('リモートワーク', 'outline', { pressed: action === 'remote' }))}</div>`);
}

function attendance(status, { changed = false, action = '' } = {}) {
  return browser('勤怠状況', `<p${changed ? ' class="changed component-change"' : ''}>勤怠状況：${status}</p>
    ${buttons(button('出勤する', 'primary', { pressed: action === 'start' }),
      button('退勤する', 'secondary', { pressed: action === 'end' }))}`);
}

function selection(name, { changed = false, action = '' } = {}) {
  const rows = employeeRows.slice(0, 2).map(([id, employee]) =>
    [id, employee, button('選択', 'small-outline', { pressed: action === id })]);
  return browser('社員の選択', `<p${changed ? ' class="changed component-change"' : ''}>選択中の社員：${name}</p>
    ${table(['社員番号', '氏名', '操作'], rows)}
    ${buttons(button('選択を解除', 'secondary', { pressed: action === 'clear' }))}`);
}

function presence(status, { changed = false, action = '' } = {}) {
  const away = status === '離席中';
  const atDesk = status === '在席中';
  const notice = away ? '<p class="urgent text-danger">緊急の連絡は電話でお願いします。</p>' : '';
  const statusText = `在席状況：${status}`;
  return browser('社員の在席状況', `<div class="presence">
    <div${changed ? ' class="changed component-change"' : ''}>
      <p>${away || atDesk ? `<strong class="${away ? 'text-danger' : 'text-success'}">${statusText}</strong>` : statusText}</p>${notice}
    </div>
    ${buttons(button('離席する', 'outline', { disabled: away, pressed: action === 'away' }),
      button('在席に戻る', 'outline', { disabled: atDesk, pressed: action === 'return' }))}</div>`);
}

function confirmation(name, department, experience, changed = false) {
  return `<div class="confirmation${changed ? ' changed' : ''}"><h4>入力内容の確認</h4>
    <p>氏名：${name}</p><p>部署：${department}</p><p>Reactの経験：${experience}</p></div>`;
}

function registration(name, department, checked, { before = false, field = '', clear = false } = {}) {
  const departments = ['未設定', '営業部', '開発部', '総務部'];
  const result = before ? confirmation('', '', '') : confirmation(name || '未入力', department, checked ? 'あり' : 'なし', true);
  return browser('社員登録', `<div class="registration">
    <label class="field">氏名<input${field === 'name' ? ' class="changed"' : ''} type="text" value="${name}"></label>
    <label class="field">部署<select${field === 'department' ? ' class="changed"' : ''}>
      ${departments.map(item => `<option${item === department ? ' selected' : ''}>${item}</option>`).join('')}</select></label>
    <label class="checkbox${field === 'experience' ? ' changed' : ''}"><input type="checkbox"${checked ? ' checked' : ''}>Reactの経験あり</label>
    ${buttons(button('入力をクリア', 'secondary', { pressed: clear }))}${result}</div>`);
}

module.exports = {
  'ex02-21-comparison': comparison(
    browser('未設定', '<p>未設定</p>'),
    browser('社員管理システム', '<p class="changed component-change">社員情報と勤怠状況を確認できます。</p>', 'changed top-title'),
    { note: excerpt },
  ),
  'ex02-22-comparison': comparison(
    profileScreen(null, { action: 'office' }), profileScreen(workplaces.office, { highlightAll: true }),
    { note: `${excerpt}／両方で［オフィス］を押した直後` },
  ),
  'ex02-22-states': operationScreens([
    ['初期表示', profileScreen(workplaces.initial, { action: 'office' })],
    ['［オフィス］の直後', profileScreen(workplaces.office, { changed: true, action: 'remote' })],
    ['［リモートワーク］の直後', profileScreen(workplaces.remote, { changed: true })],
  ], true),
  'ex02-23-comparison': comparison(attendance('未設定', { action: 'start' }), attendance('出勤中', { changed: true }), {
    note: `${excerpt}／両方で［出勤する］を押した状態`,
  }),
  'ex02-23-states': operationScreens([
    ['初期表示', attendance('未出勤', { action: 'start' })],
    ['［出勤する］の直後', attendance('出勤中', { changed: true, action: 'end' })],
    ['［退勤する］の直後', attendance('退勤済み', { changed: true })],
  ], true),
  'ex02-24-comparison': comparison(selection('未選択', { action: 101 }), selection('田中 太郎', { changed: true }), {
    note: `${excerpt}／両方で田中 太郎の行の［選択］を押した状態`,
  }),
  'ex02-24-states': operationScreens([
    ['初期表示', selection('未選択', { action: 101 })],
    ['田中 太郎の行で［選択］を押した直後', selection('田中 太郎', { changed: true, action: 102 })],
    ['鈴木 花子の行で［選択］を押した直後', selection('鈴木 花子', { changed: true, action: 'clear' })],
    ['［選択を解除］の直後', selection('未選択', { changed: true })],
  ]),
  'ex02-25-comparison': comparison(presence('未設定', { action: 'away' }), presence('離席中', { changed: true }), {
    note: `${excerpt}／両方で［離席する］を押した状態`,
  }),
  'ex02-25-states': operationScreens([
    ['初期表示', presence('在席中', { action: 'away' })],
    ['［離席する］の直後', presence('離席中', { changed: true, action: 'return' })],
    ['［在席に戻る］の直後', presence('在席中', { changed: true })],
  ], true),
  'ex02-26-comparison': comparison(
    browser('社員一覧', table(['社員番号', '氏名', '部署'], [['未設定', '未設定', '未設定']])),
    browser('社員一覧', table(['社員番号', '氏名', '部署'], employeeRows, true)),
    { note: excerpt },
  ),
  'ex02-27-comparison': comparison(
    registration('高橋 直人', '営業部', true, { before: true }),
    registration('高橋 直人', '営業部', true),
    { note: `${excerpt}／両方に同じ値を入力した状態` },
  ),
  'ex02-27-states': operationScreens([
    ['初期表示', registration('', '未設定', false)],
    ['氏名を入力した後', registration('高橋 直人', '未設定', false, { field: 'name' })],
    ['部署を選択した後', registration('高橋 直人', '営業部', false, { field: 'department' })],
    ['チェックした直後', registration('高橋 直人', '営業部', true, { field: 'experience' })],
    ['チェックを外した直後', registration('高橋 直人', '営業部', false, { field: 'experience', clear: true })],
    ['［入力をクリア］の直後', registration('', '未設定', false)],
  ], true),
};

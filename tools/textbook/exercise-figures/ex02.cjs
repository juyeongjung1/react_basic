const { readFileSync } = require('node:fs');
const path = require('node:path');
const { arrow, browser, button, comparison, panel, table } = require('./components.cjs');

const excerpt = '対象画面のみ抜粋';

const employeeRows = [
  [101, '田中 太郎', '開発部', true],
  [102, '鈴木 花子', '総務部', false],
  [103, '佐藤 健一', '営業部', true],
  [104, '伊藤 美咲', '開発部', false],
];
const operationNote = `<p class="figure-note">${excerpt}／完成後の操作順</p>`;

function buttons(...items) {
  return `<div class="button-row">${items.join('')}</div>`;
}

function operationScreens(steps) {
  return `${operationNote}<div class="operation-screens">
      ${steps.map(([label, screen], index) => panel(`${index + 1}. ${label}`, screen)).join('')}
    </div>`;
}

function fourStepFlow(steps, actions) {
  const screens = steps.map(([label, screen], index) => panel(`${index + 1}. ${label}`, screen));
  return `${operationNote}
    <div class="comparison with-action">${screens[0]}${arrow(actions[0])}${screens[1]}</div>
    <div class="operation-turn">↓ ${actions[1]}</div>
    <div class="comparison with-action">${screens[3]}${arrow(actions[2], true)}${screens[2]}</div>`;
}

function profileComparison() {
  const file = path.join(__dirname, '../../../ex2-sample/public/images/photo2.png');
  const photo = readFileSync(file).toString('base64');
  return comparison(
    browser('社員情報', `<div class="profile-empty" aria-hidden="true"></div>
      <div><p>氏名：未設定</p><p>部署：未設定</p></div>
      <p class="profile-location">出勤場所：未設定</p>`),
    browser('社員情報', `<img class="profile changed" src="data:image/png;base64,${photo}" width="140" alt="田中 太郎">
      <div class="changed component-change"><p>氏名：田中 太郎</p><p>部署：開発部</p></div>
      <p class="profile-location changed component-change"><strong class="text-primary">出勤場所：新宿オフィス</strong></p>`),
    { note: excerpt, action: '指定箇所を<br>実装して保存' },
  );
}

const workplaces = {
  initial: { photo: 1, location: '未設定', color: '' },
  office: { photo: 2, location: '新宿オフィス', color: 'text-primary fw-bold' },
  remote: { photo: 3, location: '在宅勤務', color: 'text-danger fw-bold' },
};

function workplaceProfile(workplace, { changed = false, action = '' } = {}) {
  let photo = '<div class="profile-empty" aria-hidden="true"></div>';
  if (workplace) {
    const imagePath = path.join(__dirname, '../../../ex2-sample/public/images', `photo${workplace.photo}.png`);
    const image = readFileSync(imagePath).toString('base64');
    photo = `<img class="profile${changed ? ' changed' : ''}" src="data:image/png;base64,${image}" width="140" alt="田中 太郎">`;
  }
  return browser('社員情報', `${photo}
    <div><p>氏名：田中 太郎</p><p>部署：開発部</p></div>
    <p class="profile-location ${workplace?.color ?? ''}${changed ? ' changed component-change' : ''}">出勤場所：${workplace?.location ?? '未設定'}</p>
    <div class="workplace-picker"><h4>本日の出勤場所</h4>
      ${buttons(button('オフィス', 'outline', { pressed: action === 'office' }),
        button('リモートワーク', 'outline', { pressed: action === 'remote' }))}</div>`);
}

function selection(name, department, { changed = false, action = '' } = {}) {
  const rows = employeeRows.slice(0, 2).map(([id, employee, team]) =>
    [id, employee, team, button('選択', 'small-outline', { pressed: action === id })]);
  return browser('社員の選択', `<div class="employee-selection">
    <div${changed ? ' class="changed component-change"' : ''}><p>選択中の社員：${name}</p><p>部署：${department}</p></div>
    ${table(['社員番号', '氏名', '部署', '操作'], rows)}
    ${buttons(button('選択を解除', 'secondary', { pressed: action === 'clear' }))}</div>`);
}

function presence(status, count, { changed = false, action = '' } = {}) {
  const away = status === '離席中';
  const atDesk = status === '在席中';
  const notice = away ? '<p class="urgent text-danger">緊急の連絡は電話でお願いします。</p>' : '';
  const statusText = `在席状況：${status}`;
  return browser('社員の在席状況', `<div class="presence">
    <div${changed ? ' class="changed component-change"' : ''}>
      <p class="${away ? 'text-danger fw-bold' : atDesk ? 'text-success fw-bold' : ''}">${statusText}</p>
      <p>本日の離席回数：${count}</p>${notice}
    </div>
    ${buttons(button('離席する', 'outline', { disabled: away, pressed: action === 'away' }),
      button('在席に戻る', 'outline', { disabled: atDesk, pressed: action === 'return' }))}</div>`);
}

function employeeList(name, { before = false, action = 0, highlightRows = false, changed = false } = {}) {
  const rows = before
    ? [['未設定', '未設定', '未設定', '未設定', button('選択', 'small-outline')]]
    : employeeRows.map(([id, employee, department, atDesk]) => [
      id, employee, department,
      atDesk ? '<strong class="text-success">在席中</strong>' : '<strong class="text-danger">離席中</strong>',
      button('選択', 'small-outline', { pressed: action === id }),
    ]);
  return browser('社員一覧', `<p${changed ? ' class="changed component-change"' : ''}>選択中の社員：${name}</p>
    ${table(['社員番号', '氏名', '部署', '在席状況', '操作'], rows, highlightRows)}`);
}

function confirmation(name, department, workplace, experience, changed = false) {
  const style = workplace === '新宿オフィス' ? 'text-primary fw-bold' : workplace === '在宅勤務' ? 'text-danger fw-bold' : '';
  return `<div class="confirmation${changed ? ' changed' : ''}"><h4>入力内容の確認</h4>
    <p>氏名：${name}</p><p>部署：${department}</p><p class="${style}">勤務先：${workplace}</p>
    <p>Reactの経験：${experience}</p></div>`;
}

function registration({ name, department, workplace, checked }, { before = false, action = '' } = {}) {
  const departments = ['未設定', '営業部', '開発部', '総務部'];
  const result = before ? confirmation('', '', '', '') :
    confirmation(name || '未入力', department, workplace, checked ? 'あり' : 'なし', action !== '');
  const settingsChanged = action === 'switch';
  return browser('社員登録', `<div class="registration">
    <div class="registration-fields${action === 'fill' || action === 'clear' ? ' changed' : ''}">
      <label class="field">氏名<input type="text" value="${name}"></label>
      <label class="field">部署<select>${departments.map(item => `<option${item === department ? ' selected' : ''}>${item}</option>`).join('')}</select></label>
      <fieldset class="workplace-field${settingsChanged ? ' changed' : ''}"><legend>勤務先</legend>
        <div class="workplace-options">${['新宿オフィス', '在宅勤務'].map(item =>
          `<label class="checkbox"><input type="radio"${item === workplace ? ' checked' : ''}>${item}</label>`).join('')}</div></fieldset>
      <label class="checkbox${settingsChanged ? ' changed' : ''}"><input type="checkbox"${checked ? ' checked' : ''}>Reactの経験あり</label>
    </div>
    ${buttons(button('入力をクリア', 'secondary', { pressed: action === 'clear' }))}${result}</div>`);
}

const emptyForm = { name: '', department: '未設定', workplace: '新宿オフィス', checked: false };
const filledForm = { name: '高橋 直人', department: '営業部', workplace: '在宅勤務', checked: true };

module.exports = {
  'ex02-21-comparison': comparison(
    browser('', ''),
    browser('社員管理システム', '<p class="changed component-change">社員情報と勤怠状況を確認できます。</p>', 'changed top-title'),
    { note: excerpt, beforeCallout: 'アプリは起動しています。見出しと案内文は実装前なので空白です。' },
  ),
  'ex02-22-comparison': profileComparison(),
  'ex02-23-comparison': comparison(
    workplaceProfile(null, { action: 'office' }),
    workplaceProfile(workplaces.office, { changed: true, action: 'office' }),
    {
      note: `${excerpt}／両方で［オフィス］をクリックした直後`,
      beforeCallout: '［オフィス］を押した後も写真は空欄で、出勤場所は「未設定」です。',
    },
  ),
  'ex02-23-states': fourStepFlow([
    ['初期表示', workplaceProfile(workplaces.initial)],
    ['オフィス勤務', workplaceProfile(workplaces.office, { changed: true, action: 'office' })],
    ['リモートワーク', workplaceProfile(workplaces.remote, { changed: true, action: 'remote' })],
    ['再びオフィス勤務', workplaceProfile(workplaces.office, { changed: true, action: 'office' })],
  ], ['［オフィス］', '［リモートワーク］をクリック', '再度<br>［オフィス］']),
  'ex02-24-comparison': comparison(
    selection('未選択', '未設定', { action: 101 }),
    selection('田中 太郎', '開発部', { changed: true, action: 101 }),
    { note: `${excerpt}／両方で田中 太郎の行の［選択］をクリックした直後` },
  ),
  'ex02-24-states': operationScreens([
    ['初期表示', selection('未選択', '未設定')],
    ['田中 太郎の行で［選択］', selection('田中 太郎', '開発部', { changed: true, action: 101 })],
    ['鈴木 花子の行で［選択］', selection('鈴木 花子', '総務部', { changed: true, action: 102 })],
    ['［選択を解除］', selection('未選択', '未設定', { changed: true, action: 'clear' })],
  ]),
  'ex02-25-comparison': comparison(
    presence('未設定', '未設定', { action: 'away' }),
    presence('離席中', '1回', { changed: true, action: 'away' }),
    { note: `${excerpt}／両方で［離席する］をクリックした直後` },
  ),
  'ex02-25-states': fourStepFlow([
    ['初期表示', presence('在席中', '0回')],
    ['1回目の離席', presence('離席中', '1回', { changed: true, action: 'away' })],
    ['在席に戻った直後', presence('在席中', '1回', { changed: true, action: 'return' })],
    ['2回目の離席', presence('離席中', '2回', { changed: true, action: 'away' })],
  ], ['［離席する］', '［在席に戻る］をクリック', '再度<br>［離席する］']),
  'ex02-26-comparison': `<div class="vertical-flow">${comparison(
    employeeList('未選択', { before: true }),
    employeeList('未選択', { highlightRows: true }),
    { note: `${excerpt}／いずれも初期表示` },
  )}</div>`,
  'ex02-26-states': `<div class="vertical-flow">${operationNote}
    ${panel('1. 初期表示', employeeList('未選択'))}
    ${arrow('佐藤 健一（103）の［選択］')}
    ${panel('2. 佐藤 健一を選択した直後', employeeList('佐藤 健一', { changed: true, action: 103 }))}
    ${arrow('伊藤 美咲（104）の［選択］')}
    ${panel('3. 伊藤 美咲を選択した直後', employeeList('伊藤 美咲', { changed: true, action: 104 }))}
  </div>`,
  'ex02-27-comparison': comparison(
    registration(filledForm, { before: true }),
    registration(filledForm, { action: 'fill' }),
    {
      note: `${excerpt}／両方に同じ値を入力した状態`,
      beforeCallout: '入力欄は操作できます。下の確認欄は空欄のままです。',
      afterCallout: '入力した値が下の確認欄に反映されます。',
    },
  ),
  'ex02-27-states': fourStepFlow([
    ['初期表示', registration(emptyForm)],
    ['全項目を入力した直後', registration(filledForm, { action: 'fill' })],
    ['勤務先と経験を変更した直後', registration({ ...filledForm, workplace: '新宿オフィス', checked: false }, { action: 'switch' })],
    ['［入力をクリア］の直後', registration(emptyForm, { action: 'clear' })],
  ], ['氏名・部署・<br>勤務先・経験<br>を入力', '［新宿オフィス］を選択し、経験のチェックを外す', '［入力を<br>クリア］']),
};

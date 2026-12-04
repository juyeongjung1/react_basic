const { readFileSync } = require('node:fs');
const path = require('node:path');
const { arrow, browser, button, comparison, panel, sequence, table } = require('./components.cjs');

const excerpt = '対象画面のみ抜粋';
const profile = readFileSync(path.join(__dirname, '../../../ex02/question/public/images/profile.png')).toString('base64');

const employeeRows = [
  [101, '田中 太郎', '開発部'],
  [102, '鈴木 花子', '総務部'],
  [103, '佐藤 健一', '営業部'],
  [104, '伊藤 美咲', '開発部'],
];

function buttons(...items) {
  return `<div class="button-row">${items.join('')}</div>`;
}

function attendance(status, changed = false) {
  return browser('勤怠状況', `<p${changed ? ' class="changed component-change"' : ''}>勤怠状況：${status}</p>
    ${buttons(button('出勤する', 'primary', { pressed: true }), button('退勤する', 'secondary'))}`);
}

function selection(name, changed = false) {
  const rows = employeeRows.slice(0, 2).map(([id, employee], index) =>
    [id, employee, button('選択', 'small-outline', { pressed: index === 0 })]);
  return browser('社員の選択', `<p${changed ? ' class="changed component-change"' : ''}>選択中の社員：${name}</p>
    ${table(['社員番号', '氏名', '操作'], rows)}${buttons(button('選択を解除', 'secondary'))}`);
}

function presence(status, { title = '社員の在席状況', changed = false } = {}) {
  const away = status === '離席中';
  const atDesk = status === '在席中';
  const notice = away ? '<p class="urgent text-danger">緊急の連絡は電話でお願いします。</p>' : '';
  const statusText = `在席状況：${status}`;
  return browser(title, `<div class="presence">
    <div${changed ? ' class="changed component-change"' : ''}>
      <p>${away || atDesk ? `<strong class="${away ? 'text-danger' : 'text-success'}">${statusText}</strong>` : statusText}</p>${notice}
    </div>
    ${buttons(button('離席する', 'outline', { disabled: away, pressed: status === '未設定' }),
    button('在席に戻る', 'outline', { disabled: atDesk }))}</div>`);
}

function confirmation(name, department, experience, changed = false) {
  return `<div class="confirmation${changed ? ' changed' : ''}"><h4>入力内容の確認</h4>
    <p>氏名：${name}</p><p>部署：${department}</p><p>Reactの経験：${experience}</p></div>`;
}

function experienceCheckbox(checked) {
  return `<label class="checkbox"><input type="checkbox"${checked ? ' checked' : ''}>Reactの経験あり</label>`;
}

function registrationInputs(name, department, checked) {
  const departments = ['未設定', '営業部', '開発部', '総務部'];
  return `<label class="field">氏名<input type="text" value="${name}"></label>
    <label class="field">部署<select>${departments.map(item => `<option${item === department ? ' selected' : ''}>${item}</option>`).join('')}</select></label>
    ${experienceCheckbox(checked)}`;
}

function registration(result) {
  return browser('社員登録', `<div class="registration">
    ${registrationInputs('高橋 直人', '営業部', true)}
    ${buttons(button('入力をクリア', 'secondary'))}${result}</div>`);
}

function state(value) {
  return `<div class="state"><strong>${value}</strong></div>`;
}

module.exports = {
  'ex02-21-comparison': comparison(
    browser('未設定', '<p>未設定</p>'),
    browser('社員管理システム', '<p class="changed component-change">社員情報と勤怠状況を確認できます。</p>', 'changed top-title'),
    { note: excerpt },
  ),
  'ex02-22-comparison': comparison(
    browser('社員情報', '<p>氏名：未設定</p><p>部署：未設定</p><p>出勤場所：未設定</p>'),
    browser('社員情報', `<div class="changed component-change">
      <img class="profile" src="data:image/png;base64,${profile}" alt="田中 太郎">
      <p>氏名：田中 太郎</p><p>部署：開発部</p><p class="text-primary"><strong>出勤場所：新宿オフィス</strong></p></div>`),
    { note: excerpt },
  ),
  'ex02-23-comparison': comparison(attendance('未設定'), attendance('出勤中', true), {
    note: `${excerpt}／両方で［出勤する］を押した状態`,
  }) + sequence(['未出勤', '出勤中', '退勤済み'].map(value => state(`勤怠状況：<br>${value}`)),
    ['［出勤する］', '［退勤する］']),
  'ex02-24-comparison': comparison(selection('未選択'), selection('田中 太郎', true), {
    note: `${excerpt}／両方で田中 太郎の行の［選択］を押した状態`,
  }) + sequence(['未選択', '田中 太郎', '鈴木 花子', '未選択'].map(state),
    ['田中 太郎の行<br>で［選択］', '鈴木 花子の行<br>で［選択］', '［選択を<br>解除］'], '完成後の操作順（選択中の社員）'),
  'ex02-25-comparison': comparison(presence('未設定'), presence('離席中', { changed: true }), {
    note: `${excerpt}／両方で［離席する］を押した状態`,
  }) + `<section class="operations"><h2>完成後の操作順</h2><div class="cycle">
      ${panel('初期表示・在席に戻った後', presence('在席中', { title: '' }))}
      <div class="cycle-arrows">${arrow('［離席する］')}${arrow('［在席に<br>戻る］', true)}</div>
      ${panel('離席後', presence('離席中', { title: '' }))}
    </div></section>`,
  'ex02-26-comparison': comparison(
    browser('社員一覧', table(['社員番号', '氏名', '部署'], [['未設定', '未設定', '未設定']])),
    browser('社員一覧', table(['社員番号', '氏名', '部署'], employeeRows, true)),
    { note: excerpt },
  ),
  'ex02-27-comparison': comparison(
    registration(confirmation('', '', '')),
    registration(confirmation('高橋 直人', '営業部', 'あり', true)),
    { note: `${excerpt}／両方に同じ値を入力した状態` },
  ) + `<div class="registration-operations">${sequence([
    panel('チェックを外した後', browser('', experienceCheckbox(false) + confirmation('高橋 直人', '営業部', 'なし'))),
    panel('入力をクリアした後', browser('', `<div class="cleared-form">
      <div class="registration">${registrationInputs('', '未設定', false)}</div>
      ${confirmation('未入力', '未設定', 'なし')}</div>`)),
  ], ['［入力を<br>クリア］'], '完成後の操作順（入力欄と確認欄の抜粋）')}</div>`,
};

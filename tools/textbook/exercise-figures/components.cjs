// 演習ガイドの静的な比較図に使うHTML部品。
function panel(label, body, callout = '') {
  const explanation = callout ? `<p class="figure-callout">${callout}</p>` : '';
  return `<section class="panel"><h2 class="panel-label">${label}</h2>${body}${explanation}</section>`;
}

function arrow(action = '', reverse = false) {
  return `<div class="connector">${action ? `<span>${action}</span>` : ''}
    <i class="arrow${reverse ? ' reverse' : ''}" aria-hidden="true"></i></div>`;
}

function comparison(before, after, {
  beforeLabel = 'Before（修正前）', afterLabel = 'After（修正後）', action = '', note = '',
  beforeCallout = '', afterCallout = '',
} = {}) {
  return `${note ? `<p class="figure-note">${note}</p>` : ''}
    <div class="comparison${action ? ' with-action' : ''}">
      ${panel(beforeLabel, before, beforeCallout)}${arrow(action)}${panel(afterLabel, after, afterCallout)}
    </div>`;
}

function sequence(states, actions, title = '完成後の操作順') {
  const steps = states.map((state, index) => index ? arrow(actions[index - 1]) + state : state);
  return `<section class="operations">${title ? `<h2>${title}</h2>` : ''}
    <div class="sequence">${steps.join('')}</div></section>`;
}

function browser(title, body, titleClass = '', { address = '', header = '', footer = '' } = {}) {
  return `<div class="window browser">
    <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
    ${address ? `<div class="browser-address"><code>${address}</code></div>` : ''}${header}
    <div class="screen">${title ? `<h3 class="${titleClass}">${title}</h3>` : ''}${body}</div>${footer}
  </div>`;
}

function explorer(tree) {
  return `<div class="window explorer"><h3>エクスプローラー</h3>${tree}</div>`;
}

function files(entries) {
  return `<ul class="file-tree">${entries.map(([name, children, changed]) => `<li>
    <span class="file-entry${changed ? ' changed' : ''}"><i class="${children ? 'folder-icon' : 'file-icon'}" aria-hidden="true"></i>${name}</span>
    ${children?.length ? files(children) : ''}</li>`).join('')}</ul>`;
}

function button(label, variant, { pressed = false, disabled = false } = {}) {
  return `<span class="button-wrap"><button type="button" class="button ${variant}${pressed ? ' changed' : ''}"
    ${disabled ? 'disabled' : ''}>${label}</button>${disabled ? '<span class="disabled-label">無効</span>' : ''}</span>`;
}

function table(headings, rows, changed = false) {
  return `<table class="data-table"><thead><tr>${headings.map(heading => `<th scope="col">${heading}</th>`).join('')}</tr></thead>
    <tbody${changed ? ' class="changed-rows"' : ''}>${rows.map(row => `<tr>${row.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

module.exports = { arrow, browser, button, comparison, explorer, files, panel, sequence, table };

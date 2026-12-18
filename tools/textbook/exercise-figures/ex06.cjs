// 第6章　社員の登録・更新・削除。共通の render.cjs に渡す教材用のHTML図版。
// 各図のベクター部分は 704px。左右8pxずつの余白は既存の .figure が持つ。
const employees = [
  [101, '田中 太郎', '開発部', 1, '2101'],
  [102, '鈴木 花子', '総務部', 0, '1201'],
  [103, '佐藤 健一', '営業部', 1, '3101'],
  [104, '伊藤 美咲', '開発部', 0, '2102'],
]
const ink='#17212b', blue='#345971', red='#c62a2d', frame='#9aaebe', pale='#eef3f7'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function label(x,y,value,size=18,weight=400,fill=ink,align='start',mono=false) {
  const font=mono?'Consolas, Liberation Mono, monospace':'Noto Sans CJK JP, Meiryo, Yu Gothic, sans-serif'
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" text-anchor="${align}" fill="${fill}">${escape(value)}</text>`
}
function box(x,y,w,h,fill='white',stroke='none',r=0,sw=1){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${r}" stroke-width="${sw}"/>`
}
const ring=(x,y,w,h)=>box(x,y,w,h,'none',red,2,2)
const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#d4dce2" fill="none"/>`
const group=(x,y,body)=>`<g transform="translate(${x},${y})">${body}</g>`
const arrow=(x,y)=>group(x,y,`<path d="M0 -2H19V-8L30 0 19 8V2H0Z" fill="${blue}"/>`)
function diagram(height,caption,content){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escape(caption)}" width="704" height="${height}" viewBox="0 0 704 ${height}" style="display:block;max-width:100%;height:auto">${box(0,0,704,height)}${label(1,21,caption,16,400,'#425568')}${content}</svg>`
  return `<div class="ex06-crud" style="break-inside:avoid">${svg}</div>`
}
function callout(x,y,w,text){
  return group(x,y,box(0,0,w,40,'#eef5fa',frame,6)+
    `<path d="M18 1L25 -6L32 1" fill="#eef5fa" stroke="${frame}"/>`+label(10,26,text,16))
}
const btn=(x,y,w,txt,c='#0d6efd',h=31,fs=16)=>box(x,y,w,h,c,'none',5)+label(x+w/2,y+h/2+5.6,txt,fs,500,'#fff','middle')
function chrome(w,h,address,heading) {
  return box(0,0,w,h,'white',frame,5)+box(1,1,w-2,16,pale,'none',4)+
    [11,22,33].map(x=>`<circle cx="${x}" cy="9" r="2.8" fill="#8095a8"/>`).join('')+
    box(1,17,w-2,29,'#f8fafc')+label(9,37,address,w<300&&address.length>29?12.6:14.5,400,'#345971','start',true)+
    line(0,46,w,46)+label(11,79,heading,24,600)
}
function status(x,y,flag,fs=16,align='middle'){
  return label(x,y,flag?'在席中':'離席中',fs,700,flag?'#198754':'#dc3545',align)
}
const fresh=[105,'山田 葵','営業部',0,'3102']
const moved=[105,'山田 葵','開発部',1,'2103']
const beforeEdit=[105,'','開発部',1,'']
const path=n=>'/exercise-6-'+n+'/employees'
const info='社員番号105の例（演習選択メニューは省略）'
const gray='#6c757d'
function dialog(w,h,lines,choice=''){
  const dw=w-34, dh=lines.length*25+75, x=17, y=Math.floor((h-dh)/2)
  let d=box(0,0,dw,dh,'white','#adbac6',7)
  lines.forEach((s,i)=>d+=label(14,31+i*25,s,17,500))
  if(choice)d+=btn(dw-184,dh-45,104,'キャンセル',gray)
  d+=btn(dw-69,dh-45,56,'OK')
  if(choice==='cancel')d+=ring(dw-188,dh-49,112,39)
  if(choice==='ok')d+=ring(dw-73,dh-49,64,39)
  if(!choice)d+=ring(7,8,dw-14,lines.length*25+9)
  return box(1,47,w-2,h-48,'#1a324a38')+group(x,y,d)
}
function form(n,data,options={}){
  const {width:w=330,show='',mark='',button=false}=options
  const edit=n===2,h=edit?485:454,off=edit?31:0
  const [id,name,dept,pres,ext]=data
  let t=chrome(w,h,path(n)+(edit?'/'+id+'/edit':'/new'),edit?'社員編集':'社員登録')
  if(edit)t+=label(12,110,'社員番号：'+id,17)
  t+=box(11,91+off,w-22,352,'white','#ccd4db',6)
  const values=[name,dept,pres?'在席中':'離席中',ext]
  const keys=['氏名','部署','在席状況','内線番号（4桁）']
  for(let i=0;i<4;i++){
    const y=121+off+70*i
    t+=label(26,y,keys[i],16,500)+box(26,y+8,w-52,32,'white','#bccad3',4)+label(36,y+31,values[i],17)
    if(i===1||i===2)t+=`<path d="M${w-49} ${y+21}l6 6 6 -6" fill="none" stroke="#374151" stroke-width="2"/>`
    if(mark==='all'||(mark==='values'&&i>0)||(mark==='other'&&(i===1||i===3)))t+=ring(22,y+4,w-44,40)
  }
  t+=btn(w-195,394+off,101,'キャンセル',gray)+btn(w-85,394+off,59,edit?'保存':'登録')
  if(button)t+=ring(w-89,390+off,67,39)
  if(show==='new')t+=dialog(w,h,['社員を登録しました。','社員番号：105'])
  if(show==='saved')t+=dialog(w,h,['社員情報を更新しました。'])
  return t
}
function detail(n,person,opt={}){
  const {width:w=330,mode='',show='',focus=''}=opt
  const [id,name,dept,pres,ext]=person,h=n===1?342:386
  let t=chrome(w,h,path(n)+'/'+id,'社員詳細')
  t+=box(11,93,w-22,n===1?185:235,'white','#c5cfd7',6)+label(26,126,name,21,700)
  const keys=['社員番号','部署','在席状況','内線番号']
  const vals=[id,dept,pres,ext]
  keys.forEach((k,i)=>{
    const y=159+i*33
    t+=label(25,y,k,17,700)
    t+=i===2?status(146,y,vals[i],17,'start'):label(146,y,vals[i],18)
  })
  if(mode==='check')t+=ring(137,137,w-169,130)
  if(mode==='id')t+=ring(138,137,53,31)
  if(n>1)t+=btn(26,279,60,'編集')
  if(n===3)t+=btn(96,279,60,'削除','#dc3545')
  if(focus==='remove')t+=ring(92,275,68,39)
  t+=btn(11,h-45,154,'社員一覧へ戻る',gray)
  if(show==='cancel'||show==='ok'||show==='confirmation')t+=dialog(w,h,['社員番号105の社員情報を','削除しますか？'],show)
  if(show==='done')t+=dialog(w,h,['社員を削除しました。'])
  return t
}
function list(n,extra=null,select=null){
  const w=383,h=445,records=extra?[...employees,extra]:employees
  let t=chrome(w,h,path(n),'社員一覧')+btn(10,91,96,'社員登録')
  t+=label(10,158,'氏名',16)+box(51,135,134,31,'white','#bbc7ce',4)+btn(194,135,58,'検索')+btn(260,135,113,'すべて表示',gray)
  t+=label(11,194,'表示件数：'+records.length+'件',17)
  const y=209,cols=[73,87,65,76,62],row=39,hd=33
  let x=10
  t+=box(10,y,w-20,hd,'#f4f7f9')+box(10,y,w-20,hd+records.length*row,'none','#cbd5de')
  const headings=['社員番号','氏名','部署','在席状況','操作']
  cols.forEach((cw,j)=>{
    if(j>0)t+=line(x,y,x,y+hd+records.length*row)
    t+=label(x+cw/2,y+23,headings[j],16,700,ink,'middle')
    records.forEach((data,i)=>{
      const sy=y+hd+row*i
      if(j===0)t+=line(x,sy,w-10,sy)
      if(j<=2)t+=label(x+cw/2,sy+25,data[j],16,400,ink,'middle')
      if(j===3)t+=status(x+cw/2,sy+25,data[3])
      if(j===4)t+=btn(x+7,sy+6,48,'詳細','#0d6efd',27,16)
    })
    x+=cw
  })
  if(extra)t+=ring(10,y+hd+row*4,w-20,row)
  if(select===102)t+=ring(w-69,y+hd+row+2,56,35)
  if(!extra)t+=ring(7,172,120,28)
  return t
}
function filtered(){
  const w=279,h=254
  let t=chrome(w,h,path(3),'社員一覧')+btn(10,91,96,'社員登録')
  t+=label(10,157,'氏名',16)+box(48,135,217,31,'white','#bbc7ce',4)+label(59,157,'山田',17)
  t+=btn(11,174,58,'検索')+btn(78,174,113,'すべて表示',gray)+ring(74,170,121,39)
  t+=label(11,238,'表示件数：0件',17)+ring(7,216,120,28)
  return t
}
function twin(left,right,o){
  const {caption=info,x=373,h=386,l='Before（修正前）',r='After（修正後）',below=[]}=o
  let t=label(1,52,l,17,700,blue)+label(x,52,r,17,700,blue)
  t+=group(1,65,left)+group(x,65,right)+arrow(x-36,65+h/2)
  if(below.length)t+=callout(2,h+78,x-45,below[0])+callout(x+1,h+78,702-x,below[1])
  return diagram(h+(below.length?126:74),caption,t)
}
module.exports={
  'ex06-61-comparison':twin(form(1,fresh,{button:true}),form(1,fresh,{show:'new'}),{
    h:454,caption:'同じ内容を入力し、［登録］をクリック（初回の例）',
    below:['登録画面のままです。','表示された社員番号を控えます。']}),
  'ex06-61-states':twin(list(1,fresh),detail(1,fresh,{width:279,mode:'check'}),{
    x:424,h:445,l:'1. ［OK］で一覧に戻る',r:'2. 登録した社員の［詳細］を開く'}),
  'ex06-62-comparison':twin(form(2,beforeEdit),form(2,fresh,{mark:'all'}),{
    h:485,caption:'山田さんの［編集］をクリック（社員番号105の例）',
    below:['氏名と内線番号が空欄です。','登録済みの4項目が表示されます。']}),
  'ex06-62-states':twin(form(2,moved,{mark:'values',button:true}),detail(2,moved,{mode:'check'}),{
    h:485,l:'1. 3項目を変更して［保存］',r:'2. 更新メッセージの［OK］を選択',
    below:['部署・在席状況・内線番号を変更。','社員番号は105のままです。']}),
  'ex06-62-other':twin(list(2,moved,102),form(2,employees[1],{width:279,mark:'other'}),{
    x:424,h:485,l:'1. 一覧に戻り、山田さんの行を確認',r:'2. 102の［詳細］から［編集］へ'}),
  'ex06-63-comparison':twin(detail(3,moved,{focus:'remove'}),detail(3,moved,{show:'confirmation'}),{
    caption:'［削除］をクリック（演習6.2で更新した社員番号105の例）',
    below:['確認メッセージは表示されません。','削除する前に社員番号を確認します。']}),
  'ex06-63-cancel':twin(detail(3,moved,{show:'cancel'}),detail(3,moved,{mode:'id'}),{
    l:'1. ［キャンセル］をクリック',r:'2. 社員詳細画面を再読み込み',
    below:['削除を中止します。','同じ社員の情報が表示されます。']}),
  'ex06-63-states':twin(detail(3,moved,{width:279,show:'ok'}),list(3),{
    x:320,h:445,l:'1. 社員番号を確認して［OK］',r:'2. 削除完了の［OK］で一覧に戻る',
    caption:'［削除］をもう一度クリック（社員番号105を削除する例）'}),
  'ex06-63-search':twin(filtered(),list(3),{
    x:320,h:445,l:'1. 「山田」で検索',r:'2. ［すべて表示］をクリック',
    caption:'ほかに「山田」を含む社員がいない場合（左は件数までを抜粋）'}),
}

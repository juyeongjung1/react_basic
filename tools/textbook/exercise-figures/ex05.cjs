// 第5章　社員検索。共通の render.cjs に渡す教材用のHTML図版。
// 各図のベクター部分は 704px。左右8pxずつの余白は既存の .figure が持つ。
const employees = [
  [101, '田中 太郎', '開発部', 1, '2101'],
  [102, '鈴木 花子', '総務部', 0, '1201'],
  [103, '佐藤 健一', '営業部', 1, '3101'],
  [104, '伊藤 美咲', '開発部', 0, '2102'],
]
const all = employees.map(e=>e[0])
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
  return `<div class="ex05-search" style="break-inside:avoid">${svg}</div>`
}
function callout(x,y,w,text){
  return group(x,y,box(0,0,w,40,'#eef5fa',frame,6)+
    `<path d="M18 1L25 -6L32 1" fill="#eef5fa" stroke="${frame}"/>`+label(10,26,text,16))
}
const btn=(x,y,w,txt,c='#0d6efd',h=31,fs=16)=>box(x,y,w,h,c,'none',5)+label(x+w/2,y+h/2+5.6,txt,fs,500,'#fff','middle')
function chrome(w,h,address,heading) {
  return box(0,0,w,h,'white',frame,5)+box(1,1,w-2,16,pale,'none',4)+
    [11,22,33].map(x=>`<circle cx="${x}" cy="9" r="2.8" fill="#8095a8"/>`).join('')+
    box(1,17,w-2,29,'#f8fafc')+label(9,37,address,15,400,'#345971','start',true)+
    line(0,46,w,46)+label(11,79,heading,24,600)
}
function status(x,y,flag,fs=16,align='middle'){
  return label(x,y,flag?'在席中':'離席中',fs,700,flag?'#198754':'#dc3545',align)
}
function terminal(active){
  let text=box(0,0,330,135,'white',frame,5)+box(1,1,328,34,pale,'none',4)+
    label(10,24,'ターミナル（ex5-api-question）',17,600)+
    label(11,60,'> ex5-api-question@1.0.0 dev:5.1',15,400,ink,'start',true)+label(11,84,'> nodemon --ext cjs server.cjs',16,400,ink,'start',true)
  if(active)text+=label(11,118,'REST API: http://127.0.0.1:3001',16,400,ink,'start',true)+ring(6,95,318,31)
  return text
}
function table(n,ids,mark,focus=0){
  const cols=n===4?[73,87,65,76,62]:[76,90,68,76]
  const heads=['社員番号','氏名','部署','在席状況','操作']
  const w=cols.reduce((a,b)=>a+b,0), rowH=n===4?40:33
  const h=34+ids.length*rowH
  let t=box(0,0,w,34,'#f6f8fa')+box(0,0,w,h,'none','#d4dce2')
  let x=0
  cols.forEach((cw,col)=>{
    if(col)t+=line(x,0,x,h)
    t+=label(x+cw/2,23,heads[col],16,700,ink,'middle')
    ids.forEach((id,i)=>{
      const data=employees.find(e=>e[0]===id), top=34+i*rowH
      if(!col)t+=line(0,top,w,top)
      const y=top+rowH/2+6
      if(col<3)t+=label(x+cw/2,y,data[col],16,400,ink,'middle')
      if(col===3)t+=status(x+cw/2,y,data[3])
      if(col===4){
        t+=btn(x+7,top+6,48,'詳細','#0d6efd',28,16)
        if(id===focus)t+=ring(x+3,top+2,56,36)
      }
    })
    x+=cw
  })
  if(mark&&ids.length)t+=ring(0,34,w,h-34)
  return t
}
function list(n,ids,kw='',mark=false,focus=0){
  const w=n===4?383:330, form=n!==2, y=form?164:126
  let part=''
  if(form)part=label(10,112,'氏名',17)+box(51,90,w-246,31,'white','#aebac6',5)+
    label(60,112,kw,17)+btn(w-187,90,55,'検索')+btn(w-124,90,114,'すべて表示','#6c757d')
  return chrome(w,y+46+all.length*(n===4?40:33),'/exercise-5-'+n+'/employees','社員一覧')+
    part+label(11,y-15,'表示件数：'+ids.length+'件',17)+
    (mark?ring(7,y-35,120,27):'')+group(10,y,table(n,ids,mark,focus))
}
function detail(id,filled=true,w=330){
  let part=chrome(w,337,'/exercise-5-4/employees/'+id,'社員詳細')
  if(filled){
    const data=employees.find(e=>e[0]===id)
    part+=box(11,91,w-22,182,'white','#cbd4dc',6)+label(25,121,data[1],21,600)
    const keys=['社員番号','部署','在席状況','内線番号']
    const values=[data[0],data[2],data[3],data[4]]
    keys.forEach((key,i)=>{
      const y=157+i*32
      part+=label(25,y,key,18,700)
      part+=i===2?status(145,y,values[i],18,'start'):label(145,y,values[i],18)
    })
    part+=ring(137,231,64,30)
  }
  return part+btn(11,filled?289:95,156,'社員一覧へ戻る','#6c757d',34,17)
}
function compare(note,left,right,h,from,to){
  return diagram(h+130,note,
    label(1,53,'Before（修正前）',18,700,blue)+label(373,53,'After（修正後）',18,700,blue)+
    group(1,65,left)+group(373,65,right)+arrow(337,65+h/2)+
    callout(2,79+h,328,from)+callout(374,79+h,328,to))
}
function sequence(){
  const items=[['1. 「田中」で検索',[101],'田中'],['2. 「山田」で検索',[],'山田'],
    ['3. ［すべて表示］をクリック',all,''],['4. 空欄のまま［検索］をクリック',all,'']]
  return diagram(790,'完成後の操作順（演習選択メニューは省略）',
    items.map(([title,ids,kw],i)=>{
      const x=i%2===0?1:373,y=i<2?54:432
      return label(x,y,title,17,700,blue)+group(x,y+11,list(3,ids,kw,i<3))
    }).join('')+arrow(337,234)+arrow(337,610))
}
module.exports={
  'ex05-51-comparison':compare('dev:5.1 の実行結果（ターミナルの一部を抜粋）',
    terminal(false),terminal(true),135,'起動メッセージは表示されません。','サーバーの接続先が表示されます。'),
  'ex05-52-comparison':compare('社員一覧を開いた直後（演習選択メニューは省略）',
    list(2,[]),list(2,all,'',true),304,'表には見出しだけが表示されます。','社員番号順に4名が並びます。'),
  'ex05-53-comparison':compare('［氏名］欄に「藤」と入力して［検索］をクリック（演習選択メニューは省略）',
    list(3,all,'藤'),list(3,[103,104],'藤',true),342,'「藤」で検索しても4件のままです。','氏名に「藤」を含む2名が残ります。'),
  'ex05-53-states':sequence(),
  'ex05-54-comparison':compare('「藤」で検索し、伊藤 美咲さんの［詳細］をクリック（演習選択メニューは省略）',
    detail(104,false),detail(104),337,'社員情報は表示されません。','伊藤さんの内線番号は2102です。'),
  'ex05-54-states':diagram(449,'完成後の操作順（演習選択メニューは省略）',
    label(1,52,'1. ［社員一覧へ戻る］をクリック',17,700,blue)+group(1,64,list(4,all,'',false,103))+
    arrow(389,239)+label(424,52,'2. 佐藤さんの［詳細］をクリック',16,700,blue)+group(424,64,detail(103,true,279)))
}

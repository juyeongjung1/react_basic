# 講義テキストへの参照ページの照合

2026年12月18日　｜　[レビュー報告書に戻る](review-report.md)　｜　[全28演習の確認結果](review-coverage.md)

第1〜4章の21演習にある27か所を、同日版の講義テキスト全370ページと照合した。9か所は指定の節・補足と重ならず、18か所は一部分だけが重なる。参考サンプルのファイルパスはこの集計に含めていない。

第5・6章と同じく、節番号、講義ファイル、確認箇所の組み合わせで案内すれば、講義テキストの改ページで参照先がずれるのを防げる。ページを残す場合は「参照案」を使う。該当節の全ページを載せる場合は「該当範囲」を使う。

ページは表紙からの通し番号。「該当範囲」は講義テキストの当該見出しから次の節または章の直前までで、末尾の確認演習や章のまとめを含む。2.7の補足は、見出し「ラジオボタンの場合」から次の確認演習の直前まで。4.1の同じ範囲が導入文と参考欄に別々にあるため、2か所として数えた。

| ガイド | 原稿の行 | 参照先 | 現在 | 該当範囲 | 重なり | 参照案 | 探す内容 |
|---|---:|---|---:|---:|---|---:|---|
| 1.3（p.7） | [93](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex01/chapter.md#L93) | 1.3節 | 34〜43 | 30〜38 | 一部 | 32〜36 | 作成コマンドと問いへの回答 |
| 1.4（p.8） | [153](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex01/chapter.md#L153) | 1.4節 | 44〜49 | 39〜43 | **なし** | 41〜43 | npm install とBootstrapの追加 |
| 1.5（p.10） | [219](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex01/chapter.md#L219) | 1.5節 | 50〜60 | 44〜54 | 一部 | 45〜53 | ［Npm スクリプト］からの起動、編集と停止 |
| 2.1（p.16） | [158](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L158) | 2.1節 | 66〜69 | 57〜65 | **なし** | 58〜61 | App.tsx、関数コンポーネントと定数 |
| 2.2（p.18） | [222](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L222) | 2.2節 | 76〜83 | 66〜76 | 一部 | 67〜74 | オブジェクト、表示式、src と className |
| 2.3（p.20） | [296](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L296) | 2.3節 | 87〜95 | 77〜88 | 一部 | 78〜85 | useState と更新用関数 |
| 2.3（p.20） | [302](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L302) | 2.2節 | 76〜83 | 66〜76 | 一部 | 67〜74 | オブジェクト、表示式、src と className |
| 2.4（p.24） | [393](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L393) | 2.4節 | 100〜107 | 89〜101 | 一部 | 91〜99 | 関数を渡す場合と引数を指定する場合 |
| 2.5（p.27） | [481](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L481) | 2.5節 | 112〜124 | 102〜115 | 一部 | 103〜111 | 条件式、論理AND、disabled |
| 2.6（p.31） | [583](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L583) | 2.6節 | 126〜135 | 116〜127 | 一部 | 117〜125 | map による行の生成と key |
| 2.7（p.35） | [693](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L693) | 2.7節 | 139〜155 | 128〜149 | 一部 | 130〜144 | フォーム、クリア処理、ラジオボタン |
| 2.7（p.35） | [697](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L697) | 2.7節の補足 | 154〜155 | 143〜144 | **なし** | 143〜144 | ラジオボタンの場合 |
| 3.1（p.44） | [172](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L172) | 3.1節 | 166〜176 | 153〜169 | 一部 | 155〜166 | 子コンポーネント、Props と一覧 |
| 3.2（p.47） | [267](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L267) | 3.2節 | 186〜193 | 170〜186 | 一部 | 176〜183 | Routes と Route、配布用のパス |
| 3.3（p.50） | [367](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L367) | 3.3節 | 197〜210 | 187〜200 | 一部 | 189〜197 | 共通レイアウト、Outlet、空のパス |
| 3.4（p.53） | [446](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L446) | 3.4節 | 211〜223 | 201〜213 | 一部 | 202〜210 | Link、NavLink と end |
| 3.5（p.56） | [530](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L530) | 3.5節 | 224〜239 | 214〜229 | 一部 | 216〜226 | 詳細画面へのリンクと useParams |
| 3.6（p.60） | [630](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L630) | 3.6節 | 240〜254 | 230〜245 | 一部 | 232〜241 | 登録画面、useNavigate とキャンセル |
| 4.1（p.68） | [159](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L159) | 4.1節 | 259〜264 | 249〜254 | **なし** | 249〜254 | REST APIとHTTPメソッド |
| 4.1（p.68） | [165](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L165) | 4.1節 | 259〜264 | 249〜254 | **なし** | 249〜254 | APIの考え方。起動は別途4.2節の256〜257 |
| 4.2（p.72） | [275](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L275) | 4.2節 | 265〜274 | 255〜264 | **なし** | 256〜263 | 練習用APIの起動、AxiosとURLの指定 |
| 4.3（p.74） | [348](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L348) | 4.3節 | 275〜281 | 265〜271 | **なし** | 266〜270 | 配列の型、取得と画面の更新 |
| 4.3（p.74） | [348](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L348) | 2.6節 | 125〜137 | 116〜127 | 一部 | 117〜125 | map による行の生成と key |
| 4.4（p.78） | [456](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L456) | 4.4節 | 282〜289 | 272〜279 | **なし** | 273〜277 | useEffect と非同期関数の呼び出し |
| 4.4（p.78） | [456](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L456) | 2.4節 | 98〜110 | 89〜101 | 一部 | 91〜99 | 関数を渡す場合と引数を指定する場合 |
| 4.5（p.81） | [557](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L557) | 4.5節 | 290〜297 | 280〜288 | **なし** | 281〜285 | try、catch とエラー表示 |
| 4.5（p.81） | [557](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L557) | 2.5節 | 111〜124 | 102〜115 | 一部 | 103〜111 | 条件式、論理AND、disabled |

## 参照欄の短い文案

- **演習2.7**　テキスト2.7節で、入力欄とstateの連動、入力をクリアする処理を確認してください。勤務先の選択は、同じ節の補足「ラジオボタンの場合」を参照してください。
- **演習4.4**　テキスト4.4節で、useEffectから非同期関数を呼び出す方法を確認してください。ボタンのonClickに関数を渡す方法は、テキスト2.4節を参照してください。

講義ファイルのパスと「参考サンプル」の装飾はそのまま使う。第5・6章の参考欄は節番号で案内しているため、上表のページ修正は生じない。

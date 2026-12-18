// 演習ガイドの奥付。書名・副題・版表示は表紙から取得する。
#set page(width: 595.32pt, height: 841.92pt, margin: 0pt)
#set text(font: "Meiryo UI", size: 9pt, lang: "ja", top-edge: 0pt, bottom-edge: 0pt,
  cjk-latin-spacing: none, kerning: false, overhang: false)
#let at(x, y, body) = place(top + left, dx: x * 1pt, dy: y * 1pt, body)

#let colophon(title, subtitle, number) = {
  at(72.14, 510.43, strong(title.replace(" 演習ガイド", "")))
  at(72.14, 525.31, strong(subtitle))
  at(72.14, 540.19, strong[演習ガイド])
  at(336.79, 501.55, underline(strong[無断複写・複製の禁止]))
  at(336.79, 516.43, [本書は著作権法上の保護を受けています。])
  at(336.79, 531.31, [本書の全部または一部を無断で複写複製することは])
  at(336.79, 546.19, [禁じられています。])

  at(67.22, 561.79, rect(width: 461pt, height: 0.48pt, stroke: none, fill: black))
  at(72.14, 583.30, text(cjk-latin-spacing: auto)[2026年12月18日])
  at(198.89, 583.30, text(cjk-latin-spacing: auto)[第1版])
  at(239.57, 583.30, [発行])

  at(291.65, 597.58, [著])
  at(309.77, 597.58, [者])
  at(291.65, 612.46, [発行者])
  at(336.79, 604.30, [トレノケート株式会社])
  at(336.79, 625.90, [〒163-6027])
  at(336.79, 640.78, [東京都新宿区西新宿6丁目8番1号])
  at(336.79, 655.66, [住友不動産新宿オークタワー27階])
  at(336.79, 670.54, [電話 03-3347-9686])
  at(336.79, 697.30, link("https://www.trainocate.co.jp/"))

  at(67.22, 729.00, rect(width: 461pt, height: 0.48pt, stroke: none, fill: black))
  at(72.14, 751.20, [落丁本、乱丁本はお取り替えいたします。])
  at(72.14, 766.08, [© 2026 Trainocate Japan, Ltd.])
  at(336.79, 758.64, box(width: 177.72pt, align(right, number)))
}

import { useState } from 'react'
import Sample2_1 from './components/Sample2_1'
import Sample2_2 from './components/Sample2_2'
import Sample2_3 from './components/Sample2_3'
import Sample2_4 from './components/Sample2_4'
import Sample2_5 from './components/Sample2_5'
import Sample2_6 from './components/Sample2_6'
import Sample2_7 from './components/Sample2_7'

const lessons = [
  { label: '2.1 受取窓口の見出しと案内を表示する', component: Sample2_1 },
  { label: '2.2 教材画像と注文金額を表示する', component: Sample2_2 },
  { label: '2.3 注文数を1冊ずつ増やす', component: Sample2_3 },
  { label: '2.4 受取方法を選ぶ', component: Sample2_4 },
  { label: '2.5 申込枠の残数に応じて表示を変える', component: Sample2_5 },
  { label: '2.6 教材の在庫一覧を表示する', component: Sample2_6 },
  { label: '2.7 教材の受取申込フォームを作る', component: Sample2_7 },
]

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const ActiveLesson = lessons[activeIndex].component

  return (
    <>
      <nav className="container mt-3" aria-label="第2章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第2章の完成サンプル</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          {lessons.map((lesson, index) => (
            <li className="nav-item" key={lesson.label}>
              <button
                type="button"
                className={index === activeIndex ? 'nav-link active' : 'nav-link'}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                {lesson.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <ActiveLesson />
    </>
  )
}

import { useState } from 'react'
import Q2_1 from './components/Q2_1'
import Q2_2 from './components/Q2_2'
import Q2_3 from './components/Q2_3'
import Q2_4 from './components/Q2_4'
import Q2_5 from './components/Q2_5'
import Q2_6 from './components/Q2_6'
import Q2_7 from './components/Q2_7'

const lessons = [
  { label: '2.1 社員管理システムのトップ画面を作る', component: Q2_1 },
  { label: '2.2 プロフィール画面に社員情報を表示する', component: Q2_2 },
  { label: '2.3 出勤場所に応じてプロフィールを切り替える', component: Q2_3 },
  { label: '2.4 社員の選択ボタンで社員情報を表示する', component: Q2_4 },
  { label: '2.5 在席状況に応じて表示と操作を切り替える', component: Q2_5 },
  { label: '2.6 社員一覧を表で表示し、社員を選択する', component: Q2_6 },
  { label: '2.7 社員登録フォームと入力内容の確認欄を作る', component: Q2_7 },
]

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const ActiveLesson = lessons[activeIndex].component

  return (
    <>
      <nav className="container mt-3" aria-label="第2章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第2章の穴埋め問題</p>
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

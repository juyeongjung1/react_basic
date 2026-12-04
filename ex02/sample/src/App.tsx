import { useState } from 'react'
import Sample2_1 from './components/Sample2_1'
import Sample2_2 from './components/Sample2_2'
import Sample2_3 from './components/Sample2_3'
import Sample2_4 from './components/Sample2_4'
import Sample2_5 from './components/Sample2_5'
import Sample2_6 from './components/Sample2_6'
import Sample2_7 from './components/Sample2_7'

const lessons = [
  { label: '2.1 社員管理システムのトップ画面を作る', component: Sample2_1 },
  { label: '2.2 プロフィール画面に社員情報を表示する', component: Sample2_2 },
  { label: '2.3 出勤・退勤に応じて勤怠状況を更新する', component: Sample2_3 },
  { label: '2.4 社員の選択ボタンを実装する', component: Sample2_4 },
  { label: '2.5 在席状況に応じて案内とボタンを切り替える', component: Sample2_5 },
  { label: '2.6 社員一覧を表で表示する', component: Sample2_6 },
  { label: '2.7 社員登録フォームと確認欄を作る', component: Sample2_7 },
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

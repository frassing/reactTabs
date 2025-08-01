import { useState } from 'react'
import './App.css'

const tabs = [
  {
    label: 'Por que usar o React?',
    id: 0,
    content: [
      "React é extremamente popular",
      "Facilita a criação de interfaces de usuário complexas e interativas",
      "É poderoso e flexível",
      "Possui um ecossistema muito ativo e versátil",
    ],
    isActive: true,
  },
  {
    label: 'Recursos principais',
    id: 1,
    content: [
      "Componentes, JSX e Props",
      "Estado",
      "Hooks (ex.: useEffect())",
      "Renderização dinâmica",
    ],
    isActive: false,
  },
  {
    label: 'Recursos relacionados',
    id: 2,
    content: [
      "Página oficial (react.dev)",
      "Next.js (Framework Fullstack)",
      "React Native (construa aplicativos móveis nativos com React",
    ],
    isActive: false,
  },
]

function App() {
  const [activeIndex, setActiveIndex] = useState(0)

  function handleClick(index) {
    setActiveIndex(index)
    tabs.forEach((btn) => btn.isActive = false)
    tabs[index].isActive = true
  }

  return (
    <div className='appContainer'>
      <header>
        <h1>ReactJS</h1>
        <p>Estudando React</p>
      </header>
      <div className='contentContainer'>
        <menu>
          {tabs.map((tab, index) => (
            <button 
              className={`tab-btn ${tab.isActive? 'active' : ''}`} 
              key={tab.id} 
              onClick={() => {handleClick(index)}}>
                {tab.label}
            </button>
          ))}
        </menu>
        <ul className='content-list'>
          {tabs[activeIndex].content.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App

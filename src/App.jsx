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
    ]
  },
  {
    label: 'Recursos principais',
    id: 1,
    content: [
      "Componentes, JSX e Props",
      "Estado",
      "Hooks (ex.: useEffect())",
      "Renderização dinâmica",
    ]
  },
  {
    label: 'Recursos relacionados',
    id: 2,
    content: [
      "Página oficial (react.dev)",
      "Next.js (Framework Fullstack)",
      "React Native (construa aplicativos móveis nativos com React",
    ]
  },
]

function App() {
  // Estado para monitorar o Índice da "tab" clicada 
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className='appContainer'>
      <header>
        <h1>ReactJS</h1>
        <p>Estudando React</p>
      </header>
      <div className='contentContainer'>
        <menu>
          {/* Renderizar botões do menu a partir dos itens no array tabs */}
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveIndex(tab.id) }}   // atualiza o "índice ativo" com o id do botão clicado
              className={`tab-btn ${activeIndex == tab.id ? 'active' : ''}`}   // adiciona a classe "active" ao botão que tem o mesmo id do estado "índice ativo"
            >
              {tab.label}
            </button>
          ))}
        </menu>
        <ul className='content-list'>
          {/* No array "tabs", na posição do botão ativo, acessar o array "content" e transformar cada item em um li */}
          {tabs[activeIndex].content.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App

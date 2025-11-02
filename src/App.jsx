import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import  Gim  from './gym.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Gim></Gim>
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import BottomNav from './components/BottomNav';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Hi</h1>
      <BottomNav />
    </>
  )
}

export default App

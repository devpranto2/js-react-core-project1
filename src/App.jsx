import { useState } from 'react'
import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function handleClick(){
    alert('I am clicked')
  }

  const handleClick3=()=>{
    alert("clicked button 3")
  }

  const handleadd5=(num)=>{
      const newNumber=num+5;
      alert(newNumber);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      {/* <button onclick='handleClick()'>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={()=>alert("clicked four")}>Click Me 4</button>
      <button onClick={()=>handleadd5(12)}>Click add 5</button>
    </>
  )
}

export default App


import './App.css'
import{usestate}from React
import logo from './Logo'
import  Details  from './Details'
import React from 'react'
function App() {
  const[count ,setcount]=usestate{0}
  function handlecount (){
    setcount (count+1)
  }
  
  return (
    <>
    <button onCllick={handlecount}> count {count}</button>
      <h1>component 1</h1>
      <Logo/>
      <p>the sum of 8 plus 2 is {8+2} </p>
      <Details name ="paru" age="12"></Details>
    </>
  )
}

export default App

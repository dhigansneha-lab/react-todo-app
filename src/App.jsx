import React, { useState } from 'react'
import Input from './Components/Input'
import List from './Components/List'
import './App.css'



export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all")
  const [editIndex, setEditIndex] = useState(-1)
  const [text, setText] = useState("")
 
// 

  // 




  return (
    <div >
      <h1 >TODO APP</h1>
      <Input setTodos={setTodos} todos={todos} editIndex={editIndex} setEditIndex={setEditIndex} text={text} setText={setText} />
      <List todos={todos} setTodos={setTodos} setEditIndex={setEditIndex} filter={filter}  setFilter={setFilter}/>
    </div>
    
  )
}



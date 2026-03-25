import React, { useState } from 'react'
import List from './Components/List'
import Input from './Components/Input'
import'./app.css'



export default function App() {
     const [todos, setTodos]= useState([])
     const[editIndex , setEditIndex] = useState(-1)
    return (
        <div className="container">
            <h1>TODO APP</h1>
            <Input setTodos={setTodos} todos={todos} editIndex={editIndex} setEditIndex={setEditIndex}/>
            <List todos={todos} setTodos={setTodos} setEditIndex={setEditIndex}/>

        </div>
    )
}






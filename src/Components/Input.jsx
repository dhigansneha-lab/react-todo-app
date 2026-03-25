import React,{useEffect, useState} from 'react'


export default function Input({setTodos, todos, editIndex , setEditIndex}) {
    const[text,setText]= useState("")
    function addHandler(){
       if (text=="") alert("please enter a todo");
        else if(todos.includes(text)) alert("todo alerady exists");
       else{
     setTodos([...todos, text])
    }
    setText("")

    }
       function updateHandler(){
        if(text=="") alert("please enter a todo")
            else if(todos.includes(text)) alert("todo alerady exists")
        else{
    let newTodos=[...todos]
        newTodos.splice(editIndex, 1 , text)
        setTodos(newTodos)
        setEditIndex(-1)
        setText("")
    
    }
       }


useEffect(()=>{
    if(editIndex != -1){
        setText(todos[editIndex])

    }
},[editIndex]
    
)



    return (
        <div className="btns">
            <input type="text" name="" id=""  onChange={e=>setText(e.target.value)} value={text}/>
            {
                editIndex != -1 ?
              <button onClick={updateHandler}>update</button>
             :    <button onClick={addHandler}>add</button>
             

            }
            


        </div>
    )
}
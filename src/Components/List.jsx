import React from 'react'
import "./list.css"

export default function List({ todos, setTodos, setEditIndex  , filter, setFilter }) {

  if (filter === "complete") {
  todos = todos.filter((todo) => todo.completed);
}

if (filter === "incomplete") {
  todos = todos.filter((todo) => !todo.completed);
}

    function handleCopy(text){
      navigator.clipboard.writeText(text)
      alert(`${text} copied to successfully`)
  
    }

    function handleDelete(index){
      let newTodos= [...todos]
      newTodos.splice(index, 1)
      setTodos(newTodos)
    }

function comeletion(index){
  const updated = todos.map((todo, indexx)=>{
    if(indexx== index){
      return `${todo}`
      
    }
    })
    
setTodos(updated)
}

  return (
    <div>
      <ul>
        {
          todos.length>0?
          todos.map((todo, index)=>{
            return(
              <>
              <li>{todo}</li>
             <div className="btns">
              <button onClick={()=>handleCopy(todo)} >copy</button>
              <button onClick={()=>handleDelete(index)}>delete</button>
              <button onClick={()=>setEditIndex(index)}>edit</button>
              <button onClick={()=>comeletion(index)}> {
                todo.includes("  ")?"incomplete":"complete"
                 }

               </button>
              </div>
              
              </>)
            
          } )
          :<p className="no-todos">no todos added</p>
          
       
        }
      </ul>


      <div className= "buttons.container" >
       <button onClick={() => setFilter("complete")}>
      show complete todo
    </button>

    <button onClick={() => setFilter("incomplete")}>
      show incomplete todo
    </button>

    <button onClick={() => setFilter("all")}>
      show all todo
    </button>

      </div>
    </div>
    
      )
    }

   
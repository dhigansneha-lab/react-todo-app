import React from 'react'
import "./list.css"

 


export default function List({todos , setTodos ,setEditIndex}) {
   
    function handleCopy(text){
 navigator.clipboard.writeText(text)
 alert(`${text} copied successfully`)
    }
    
    function handleDelete(index){
        let newTodos=[...todos]
        newTodos.splice(index,1)
        setTodos(newTodos)

    }

    function completion(index){
        const updated = todos.map((todo, indexx)=>{
            if(indexx== index){
                return`${todo}  `
                   
                
            }
            
        })

        setTodos(updated)
    }

    return (
        <div>
            <ul>
          {
          todos.length>0?
          todos.map((todo , index)=>{
          return (
          <>
          <li>{todo} 

          </li>
          <div className="btns">

          <button onClick={()=>{handleCopy(todo)}}>copy</button>

          <button onClick={()=>handleDelete(index)}>delete</button>

          <button onClick={()=>setEditIndex(index)}>edit</button>

          <button onClick={()=>completion(index)}>{
            todo.includes(" ")?"completed" : "mark complete"
            }
            
          </button>
          </div>
          </>)
          } ) 
          : <p className="no-todo">no todos added </p>
      }
           </ul>    
              </div>   
                   

    
                  

               

               
               
          

           
           
       
    )
}
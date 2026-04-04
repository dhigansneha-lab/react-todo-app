// import React ,{useReducer , useState } from 'react'


// export default function Input() {
//     const intialState={
//         count:0
//     }

    
//     function reducerfn(state , action){
//         switch(action.type){
//             case"increment": return{
//                 ...state,
//                 count:state.count+1
//             }
//             case"decrement": return{
//                 ...state,
//                 count:state.count-1
//             }
//             case"reset": return{
//                 ...state,
//                 count:0
//             }
//             default: return state
//         }
//      }
//      const[state, dispatch]= useReducer(reducerfn, intialState)
//      return(
//         <div>{ state.count}
//         <button onClick={()=>dispatch({
//             type:"increment"
//         })}>inc</button>
//         <button onClick={()=>dispatch({
//             type:"decrement"
//         })}>dec</button>
//         <button onClick={()=>dispatch({
//             type:"reset"
//         })}>reset</button>

//         </div>
//      )

    

   
// }

//USECONTEXT


//prop drilling solution is usecontext,  redux.





// 


import React, {useEffect,useState} from 'react'



export default function Input({setTodos, todos, editIndex, setEditIndex ,text, setText}) {
  function handleAdd() {
    if(text=="") alert("please enter a todo")
      else if(todos.includes(text)) alert("todo already exists")
        else{
    setTodos([...todos, text])
    setText("")
    }
  }
function updateHandler(){
  if(text=="") alert("please enter a todo")
      else if  ( todos && todos.includes(text)) alert("todo already exists")
        else{
  let newTodos= [...todos]
  newTodos.splice(editIndex,1 ,text)
  setTodos(newTodos)
  setEditIndex(-1)
  setText("")
        }
        }


  useEffect(()=>
    {
    if(editIndex !== -1){
      setText(todos[editIndex])
    }

  },[editIndex, todos, setText])

  
  return (
    <div>
      <input type="text"   onChange={e=>setText(e.target.value)} value={text}/>
      {
        editIndex!=-1?
        <button onClick={updateHandler}>update</button>
        : <button onClick={handleAdd}>add</button>
      }
     
      
      
    </div>
    )
}



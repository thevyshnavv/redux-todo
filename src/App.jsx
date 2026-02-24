import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, deleteTask, editTask } from './todoSlice'

function App() {
  const [text, setText]  = useState("")
  const todos = useSelector(state =>state.todos)
  const dispatch = useDispatch()
  const [isEdit, setIsEdit] = useState(null)

  const handleAdd = () =>{
    if(text.trim()==="")return
if(isEdit){
  dispatch(editTask({id:isEdit,text}))
  setIsEdit(null)
}else{
    dispatch(addTask(text))
    setText("")
  }}
  const handleEdit = (todo)=>{
    setText(todo.text);
    setIsEdit(todo.id)
  }
  return (
    <div>
      <input type="text"
      value={text}
      onChange={(e)=> setText(e.target.value)} />
      <button onClick={handleAdd}>add task</button>
      <ul>
        {todos.map(todo=>(
          <li key={todo.id}>{todo.text}
          <button onClick={()=>dispatch(deleteTask(todo.id))}>delete</button>
          <button onClick={()=>handleEdit(todo)}>edit</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default App
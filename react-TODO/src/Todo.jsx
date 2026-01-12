import React, { useState } from 'react'

function Todo({todo, onChangeTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);

  const todoEditing =  !isEditing ? (<>{todo.title}
      <button
      onClick={() => setIsEditing(true)}
      >Edit</button> </>) : 
      
      (<>
      <input type="text" value={todo.title} 
      onChange={(e) => onChangeTodo(
        {
          ...todo,
          title: e.target.value,
        }
      )} />
      <button
      onClick={() => setIsEditing(false)}
      >Save</button>
      </>)


  return (
    <div>
      <input type="checkbox" checked={todo.done} onChange={(e) => 
        onChangeTodo({
          ...todo,
          done: e.target.checked,
        })
      } />
      {todoEditing}
      <button
      onClick={(e) => onDeleteTodo(todo.id)}
      >Delete</button>
    </div>
  )
}

export default Todo;

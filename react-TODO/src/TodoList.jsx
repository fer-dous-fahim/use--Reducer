import Todo from './Todo';


function TodoList({todos, onChangeTodo, onDeleteTodo}) {
    

  return (
    <div>
      <ul>
        {todos.map(todo => <Todo 
        todo={todo} 
        key={todo.id}
        onChangeTodo={onChangeTodo}
        onDeleteTodo={onDeleteTodo}
        />)}
      </ul>
    </div>
  )
}

export default TodoList

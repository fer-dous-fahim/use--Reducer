import TodoList from './TodoList';
import AddTodo from './AddTodo';
import initialTodo from './object/initialTodo';
import { useReducer } from 'react';
import todosReducer from './reducer/todosReducer';


function App() {
  const [todos, dispatch] = useReducer(todosReducer, initialTodo);

    const handleChangeTodo = (changedTodo) => {
      dispatch({
        type: "change",
        changedTodo
      })
    }

    const handleDeleteTodo = (todoId) => {
      dispatch({
        type: "delete",
        todoId
      })
    }

    const handleAddTodo = (title) => {
      dispatch({
        type: "add",
        title
      })
    }

return (
    <>
      <h1>TODO App</h1>
      <AddTodo onAddTodo={handleAddTodo} />
      <TodoList 
      todos={todos}
      onChangeTodo={handleChangeTodo}
      onDeleteTodo={handleDeleteTodo} 
      />
    </>
  )
}

export default App

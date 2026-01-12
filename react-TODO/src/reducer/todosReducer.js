import generateNextId from "../utils/generateNextId";

const todosReducer = (todos, action) => {
    switch (action.type) {
        case "change":
            return todos.map(todo => {
                if (todo.id === action.changedTodo.id) {
                return {
                    ...todo,
                    title: action.changedTodo.title,
                    done: action.changedTodo.done
                }
                }
            return todo;
        })
        case "delete":
            return todos.filter(todo => todo.id !== action.todoId);

        case "add":
            return [
                    ...todos,
                    {
                      id: generateNextId(todos),
                      title: action.title,
                      done: false,
                    }
                  ]    

    
        default:
            throw new Error("No Matching Action");
    }
}

export default todosReducer;
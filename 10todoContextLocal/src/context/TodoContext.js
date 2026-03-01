import { createContext,useContext } from "react";
export const TodoContext = createContext({
 todos:[
    {
        id:1,
        todo:'Toda msg',
        completed:false,
    }
 ], addTodo:(todo)=>{},
  addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
});
export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider
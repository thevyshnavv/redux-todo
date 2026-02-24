import { createSlice } from "@reduxjs/toolkit"
const todoSlice = createSlice({
    name: "todo",
    initialState: [{ id: 1, text: "hello" }],
    reducers: {
        addTask: (state, action) => {
            state.push({
                id: Date.now(),
                text: action.payload
            })
        },
        deleteTask: (state, action) => {
            return state.filter(todo => todo.id !== action.payload)
        },
        editTask: (state, action) => {
            const { id, text } = action.payload
            const todo = state.find(t => t.id === id)
            if(todo){
                todo.text = text;
            }
        }
    }

})
export const { addTask, deleteTask,editTask } = todoSlice.actions;
export default todoSlice.reducer;

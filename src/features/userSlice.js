import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  value: [
     { id: nanoid(), name: "Learn React", des: "Practice components and props" },
    { id: nanoid(), name: "Redux Setup", des: "Configure store and slices" },
    { id: nanoid(), name: "Build Todo App", des: "Add, delete and search tasks" }
  ],
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    createTodo:(state,action)=>{
        let newObj ={
            id:nanoid(),
            name:action.payload.name,
            des:action.payload.des,
        }
        state.value.push(newObj)
        console.log(action.payload)
    },
    deleteTodo:(state,action)=>{
        state.value=state.value.filter((usr)=>usr.id!==action.payload)
    },
    
  },
})

// Action creators are generated for each case reducer function
export const { createTodo,deleteTodo } = userSlice.actions

export default userSlice.reducer
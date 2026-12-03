import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Task = {
    id : number;
    title : string;
    completed : boolean;
}

type TaskState = {
    tasks : Task[]
}

const initialState : TaskState = {
    tasks : []
}

const taskSlice = createSlice({
    name : "tasks",
    initialState,
    reducers : {
        
        addTask : (state, action : PayloadAction<Task>) => {
            state.tasks.push(action.payload);
        },

        deleteTask : (state, action : PayloadAction<number>) => {
            state.tasks = state.tasks.filter(
                task => task.id !== action.payload
            )
        },

        toggleTask: (state, action: PayloadAction<number>) => {
            const task = state.tasks.find(
                task => task.id === action.payload
            );

            if (task) {
                task.completed = !task.completed;
            }
        }

    }
});


export const {addTask, deleteTask, toggleTask} = taskSlice.actions;
export default taskSlice.reducer;
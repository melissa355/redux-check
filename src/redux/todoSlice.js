import { createSlice } from "@reduxjs/toolkit";

// Redux slice for todo state management
const initialState = {
  tasks: [
    { id: 1, description: "Learn Redux", isDone: false },
    { id: 2, description: "Build a ToDo App", isDone: true },
  ],
  filterMode: "ALL", // 'ALL', 'DONE', 'NOT_DONE'
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    // Add new task to the list
    addTask: (state, action) => {
      // payload: { id, description, isDone: false }
      state.tasks.push(action.payload);
    },
    // Toggle task completion status
    toggleTask: (state, action) => {
      // payload: id
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    // Update task description
    editTask: (state, action) => {
      // payload: { id, description }
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        task.description = action.payload.description;
      }
    },
    // Change filter mode
    filterTask: (state, action) => {
      // payload: 'ALL' | 'DONE' | 'NOT_DONE'
      state.filterMode = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, filterTask } = todoSlice.actions;
export default todoSlice.reducer;

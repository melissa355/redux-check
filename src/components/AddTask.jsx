import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice";

// Component for adding new tasks to the todo list
const AddTask = () => {
  const [description, setDescription] = useState(""); // Store input value
  const dispatch = useDispatch();

  // Handle task submission
  const handleAdd = (e) => {
    e.preventDefault();
    // Only add task if input is not empty
    if (description.trim()) {
      dispatch(
        addTask({
          id: Date.now(), // Simple ID generation
          description,
          isDone: false,
        }),
      );
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleAdd} className="add-task-form">
      <input
        type="text"
        placeholder="Add a new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="task-input"
      />
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
};

export default AddTask;

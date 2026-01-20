import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice";

// Component for displaying and managing individual tasks
const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false); // Track edit mode
  const [newDescription, setNewDescription] = useState(task.description); // Store edited text

  // Toggle task completion status
  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  // Handle edit mode toggle and save
  const handleEdit = () => {
    if (isEditing && newDescription.trim()) {
      dispatch(editTask({ id: task.id, description: newDescription }));
    }
    setIsEditing(!isEditing);
  };

  // Cancel edit and restore original text
  const handleCancel = () => {
    setIsEditing(false);
    setNewDescription(task.description);
  };

  return (
    <div className={`task-item ${task.isDone ? "done" : ""}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          className="task-checkbox"
        />

        {isEditing ? (
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className="task-text" onClick={handleToggle}>
            {task.description}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button onClick={handleEdit} className="edit-btn">
          {isEditing ? "Save" : "Edit"}
        </button>
        {isEditing && (
          <button onClick={handleCancel} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;

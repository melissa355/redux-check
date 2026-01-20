import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { filterTask } from "../redux/todoSlice";

// Component for displaying and filtering tasks
const ListTask = () => {
  // Get tasks and filter mode from Redux store
  const { tasks, filterMode } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  // Apply filter based on current filter mode
  const filteredTasks = tasks.filter((task) => {
    if (filterMode === "DONE") return task.isDone;
    if (filterMode === "NOT_DONE") return !task.isDone;
    return true; // ALL
  });

  return (
    <div className="list-task-container">
      {/* Filter buttons to switch between ALL, DONE, and NOT_DONE tasks */}
      <div className="filter-buttons">
        <button
          className={filterMode === "ALL" ? "active" : ""}
          onClick={() => dispatch(filterTask("ALL"))}
        >
          All
        </button>
        <button
          className={filterMode === "DONE" ? "active" : ""}
          onClick={() => dispatch(filterTask("DONE"))}
        >
          Done
        </button>
        <button
          className={filterMode === "NOT_DONE" ? "active" : ""}
          onClick={() => dispatch(filterTask("NOT_DONE"))}
        >
          Not Done
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        ) : (
          <p className="no-tasks">No tasks found.</p>
        )}
      </div>
    </div>
  );
};

export default ListTask;

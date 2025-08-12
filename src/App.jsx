
import { useState } from "react";
import TaskList from "./components/TaskList";

function App() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask(e) {
    e.preventDefault();
    setTasks(prevTasks => [...prevTasks, newTask.trim()]);
    setNewTask("");
  }

  return (
    <div>
      <h1>To-Do List</h1>
      <form onSubmit={addTask}>

        <input value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
        />
        <button type="submit">Add</button>

      </form>

      <TaskList tasks = {tasks}/>

  
    </div>
  );
}

export default App;


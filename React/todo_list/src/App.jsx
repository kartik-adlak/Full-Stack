
import { useState } from "react";
import Navbar from "./components/Navbar";
import TodoList from "./components/TodoList";

function App() {

    const [tasks, setTasks] = useState([]);

    // Add Task
    const addTask = (newTask) => {
        setTasks([...tasks, newTask]);
    };

    // Complete / Undo Task
    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    // Delete Task
    const deleteTask = (id) => {
        setTasks(
            tasks.filter((task) => task.id !== id)
        );
    };

    // Dashboard Statistics
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.completed
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    return (
        <>

            <Navbar
                title="Todo List"
                onAddTask={addTask}
            />

            <TodoList
                tasks={tasks}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
            />

        </>
    );
}

export default App;

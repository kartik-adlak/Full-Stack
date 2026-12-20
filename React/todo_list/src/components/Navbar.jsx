
import { useState } from "react";
import { Home, ListTodo, CheckCircle, Menu, X, Plus } from "lucide-react";

function Navbar(props) {
    const [isOpen, setIsOpen] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [taskTitle, setTaskTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");

    const handleAddTask = () => {
        if (!taskTitle.trim()) {
            return;
        }

        const newTask = {
            id: Date.now(),
            title: taskTitle,
            description: description,
            priority: priority,
            completed: false
        };

        // App.jsx ko new task bhejna
        props.onAddTask(newTask);

        // Form reset karna
        setTaskTitle("");
        setDescription("");
        setPriority("medium");
        setShowForm(false);
    };

    return (
        <>
            <nav className="bg-gray-900 text-white px-4 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4">

                <h1 className="text-2xl font-bold">
                    {props.title}
                </h1>

                <div className={`${isOpen ? "flex" : "hidden"} md:flex items-center gap-6 flex-col md:flex-row w-full md:w-auto`}>

                    <a href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-blue-400 transition duration-300">
                        <Home size={18} />
                        <span>Home</span>
                    </a>

                    <a href="#tasks" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-blue-400 transition duration-300">
                        <ListTodo size={18} />
                        <span>My Tasks</span>
                    </a>

                    <a href="#completed" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-blue-400 transition duration-300">
                        <CheckCircle size={18} />
                        <span>Completed</span>
                    </a>

                </div>

                {/* Navbar Add Task Button */}
                <button
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 transition"
                    onClick={() => setShowForm(true)}
                >
                    <Plus size={18} />
                    <span>Add Task</span>
                </button>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </nav>

            {/* Add Task Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

                    <div className="bg-white text-gray-900 p-6 rounded-xl w-full max-w-md mx-4 shadow-xl">

                        <h2 className="text-2xl font-bold mb-5">
                            Add New Task
                        </h2>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">
                                Task Title
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your task..."
                                value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">
                                Description
                            </label>

                            <textarea
                                placeholder="Describe your task..."
                                rows={3}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="mb-5">
                            <label className="block text-sm font-medium mb-2">
                                Priority
                            </label>

                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleAddTask}
                                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                            >
                                Add Task
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;

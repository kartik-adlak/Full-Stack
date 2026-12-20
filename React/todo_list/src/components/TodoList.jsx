
function TodoList(props) {
    return (
        <div className="max-w-5xl mx-auto px-4 py-10">

            <h2 className="text-3xl font-bold text-gray-800 mb-6">
                My Tasks
            </h2>

            <div>
                {props.tasks.map((task) => (
                    <div
                        key={task.id}
                        className="bg-white p-5 rounded-xl shadow-md border border-gray-200 mb-4"
                    >

                        <h3
                            className={`text-xl font-bold mb-2 ${
                                task.completed
                                    ? "line-through text-gray-400"
                                    : "text-gray-800"
                            }`}
                        >
                            {task.title}
                        </h3>

                        <p className="text-gray-600 mb-4">
                            {task.description}
                        </p>

                        <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                task.priority === "high"
                                    ? "bg-red-100 text-red-700"
                                    : task.priority === "medium"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-green-100 text-green-700"
                            }`}
                        >
                            {task.priority}
                        </span>

                        {/* Complete Button */}
                        <button
                            onClick={() => props.onToggleTask(task.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg ml-3"
                        >
                            {task.completed ? "Undo" : "Complete"}
                        </button>

                        {/* Delete Button */}
                        <button
                            onClick={() => props.onDeleteTask(task.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg ml-2"
                        >
                            Delete
                        </button>

                    </div>
                ))}
            </div>

        </div>
    );
}

export default TodoList;

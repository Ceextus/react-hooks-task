import React, { useContext } from "react";
import TaskForm from "./components/TaskForm";
import { useTasks } from "./hooks/useTasks";
import { ThemeProvider, ThemeContext } from "./contexts/ThemeContexts";

function AppContent() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-blue-950 dark:text-white">
            Personal Task Manager
          </h1>
          <button
            onClick={toggleTheme}
            className="px-6 py-2 bg-blue-950 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-900 dark:hover:bg-blue-600 transition-colors duration-200 font-semibold"
          >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>

        <TaskForm onAddTask={addTask} />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-4">
            Your Tasks ({tasks.length})
          </h2>

          {tasks.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No tasks yet. Add your first task above!
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-200 ${
                  task.done ? "opacity-60" : ""
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-bold text-blue-950 dark:text-white mb-2 ${
                        task.done ? "line-through" : ""
                      }`}
                    >
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-gray-700 dark:text-gray-300 mb-3">
                        {task.description}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ml-4 ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
                      task.done
                        ? "bg-gray-500 hover:bg-gray-600 text-white"
                        : "bg-green-600 hover:bg-green-700 text-white"
                    }`}
                  >
                    {task.done ? "↩️ Undo" : "✓ Complete"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors duration-200"
                  >
                    🗑️ Delete
                  </button>
                  <span
                    className={`ml-auto font-semibold ${
                      task.done
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {task.done ? "Completed" : "Pending"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

import React, { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setErrors({ title: "Title is required" });
      return;
    }

    onAddTask({
      id: Date.now(),
      title,
      description,
      priority,
      done: false,
    });

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setErrors({});
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-4">
        Add New Task
      </h2>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-blue-950 dark:text-white font-medium mb-2"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border-2 border-blue-950 dark:border-blue-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter task title"
          />
          {errors.title && (
            <p className="text-red-600 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-blue-950 dark:text-white font-medium mb-2"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border-2 border-blue-950 dark:border-blue-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter task description"
            rows="3"
          />
        </div>

        <div>
          <label
            htmlFor="priority"
            className="block text-blue-950 dark:text-white font-medium mb-2"
          >
            Priority
          </label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-4 py-2 border-2 border-blue-950 dark:border-blue-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-950 text-white font-semibold py-3 rounded-lg hover:bg-blue-900 transition-colors duration-200"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}

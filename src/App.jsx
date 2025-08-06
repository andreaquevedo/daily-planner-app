import { useState } from "react";
import { TrashIcon } from "@heroicons/react/16/solid";

export const App = () => {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (e) => {
    setNewTask(e.target.value);
  };
  const addTask = () => {
    const task = {
      id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
      taskName: newTask,
      completed: false,
    };
    if (newTask.trim()) {
      setTodoList([...todoList, task]);
    }
    setNewTask("");
  };

  const deleteTask = (id) => {
    const updatedTodoList = todoList.filter((task) => task.id !== id);
    setTodoList(updatedTodoList);
    console.log("Task deleted:", id);
  };

  const handleCheckboxChange = (id) => {
    const updatedTodoList = todoList.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTodoList(updatedTodoList);
  };
  console.log(todoList);
  return (
    // flex container
    <div className="bg-linear-to-r/srgb from-red-400 to-red-300 h-screen flex items-center justify-center">
      {/* card container */}
      <div className="bg-white shadow-lg rounded-3xl p-16">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Daily planner ✅
        </h1>
        {/* input field and button */}
        <div className="mb-4 flex">
          <input
            type="text"
            value={newTask}
            onChange={handleChange}
            placeholder="Add new task"
            className="flex-grow px-3 py-2 border border-gray-400 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-r-lg"
          >
            Add
          </button>
        </div>
        {/* todo list */}
        <ul className="space-y-2">
          {todoList.map((task) => {
            return (
              <li
                key={task.id}
                className="flex items-center p-3 rounded-lg bg-slate-100 border border-gray-200"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleCheckboxChange(task.id)}
                  className="mr-2 h-5 w-5 rounded"
                />
                <span
                  className={`flex-grow ${
                    task.completed
                      ? "line-through text-gray-500"
                      : "text-gray-800"
                  }`}
                >
                  {task.taskName}
                </span>
                {/* delete button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="ml-2 border-none p-2 rounded-lg bg-red-500 text white hover:bg-red-700"
                >
                  <TrashIcon className="h-5 w-5 text-white" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

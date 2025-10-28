import React, { useReducer, useState } from "react";

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch({ type: "ADD_TODO", payload: text });
      setText("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>

        <div className="flex mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Yangi vazifa..."
            className="flex-grow p-2 rounded-l-lg text-black outline-none"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 px-4 rounded-r-lg hover:bg-blue-600"
          >
            Qo'shish
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-700 p-2 rounded-lg"
            >
              <span
                onClick={() =>
                  dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                }
                className={`cursor-pointer ${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() =>
                  dispatch({ type: "DELETE_TODO", payload: todo.id })
                }
                className="text-red-400 hover:text-red-600"
              >
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

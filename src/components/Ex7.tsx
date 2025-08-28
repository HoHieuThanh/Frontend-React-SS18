import { useReducer, useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
};

type State = {
  todos: Todo[];
};

type Action =
  | { type: "ADD_TODO"; payload: string }
  | { type: "REMOVE_TODO"; payload: number }
  | { type: "SET_TODOS"; payload: Todo[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TODO": {
      const newTodo: Todo = { id: Date.now(), text: action.payload };
      const updatedTodos = [...state.todos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return { todos: updatedTodos };
    }

    case "REMOVE_TODO": {
      const filteredTodos = state.todos.filter((t) => t.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(filteredTodos));
      return { todos: filteredTodos };
    }

    case "SET_TODOS": {
      return { todos: action.payload };
    }

    default:
      return state;
  }
}

export default function TodoList() {
  const [state, dispatch] = useReducer(reducer, { todos: [] });
  const [input, setInput] = useState("");

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      dispatch({ type: "SET_TODOS", payload: JSON.parse(storedTodos) });
    }
  }, []);

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch({ type: "ADD_TODO", payload: input });
      setInput("");
    }
  };

  const handleRemove = (id: number) => {
    const isConfirm = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (isConfirm) {
      dispatch({ type: "REMOVE_TODO", payload: id });
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
      <button
        onClick={handleAdd}
        style={{
          padding: "8px 12px",
          marginBottom: "15px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Thêm
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {state.todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              marginBottom: "8px",
            }}
          >
            {todo.text}
            <button
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onClick={() => handleRemove(todo.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

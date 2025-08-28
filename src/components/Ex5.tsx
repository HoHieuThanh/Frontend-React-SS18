import { useReducer } from "react";

type State = {
  text: string;
};

type Action = { type: "SET_TEXT"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_TEXT":
      return { ...state, text: action.payload };
    default:
      return state;
  }
}

export default function InputText() {
  const [state, dispatch] = useReducer(reducer, { text: "" });

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập chuỗi..."
        value={state.text}
        onChange={(e) =>
          dispatch({ type: "SET_TEXT", payload: e.target.value })
        }
      />
      <p>{state.text}</p>
    </div>
  );
}

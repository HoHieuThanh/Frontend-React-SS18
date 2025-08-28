import { useReducer } from "react";

type State = {
  count: number;
};

type Action = { type: "INCREASE" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREASE":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

export default function Increase() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h2>Giá trị: {state.count}</h2>
      <button onClick={() => dispatch({ type: "INCREASE" })}>
        Increase
      </button>
    </div>
  );
}

import { useReducer } from "react";

type State = {
  gender: string;
};
type Action = { type: "SET_GENDER"; payload: string };
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_GENDER":
      return { ...state, gender: action.payload };
    default:
      return state;
  }
}

export default function InputRadio() {
  const [state, dispatch] = useReducer(reducer, { gender: "Nam" });
  const genders = ["Nam", "Nữ", "Khác"];

  return (
    <div>
      {genders.map((g, index) => (
        <label key={index} style={{ marginRight: "10px" }}>
          <input
            type="radio"
            value={g}
            checked={state.gender === g}
            onChange={(e) =>
              dispatch({ type: "SET_GENDER", payload: e.target.value })
            }
          />
          {g}
        </label>
      ))}

      <p>Giới tính: {state.gender}</p>
    </div>
  );
}

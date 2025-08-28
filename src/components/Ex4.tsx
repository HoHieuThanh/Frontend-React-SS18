import { useState, useCallback } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#000000");

  const handleChangeColor = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div>
      <h3>Màu người dùng chọn</h3>
      <input
        type="color"
        value={color}
        onChange={handleChangeColor}
      />

      <p>
        Hiển thị: <span style={{ color: color }}>{color}</span>
      </p>

      <div
        style={{
          height: "100px",
          backgroundColor: color,
        }}
      ></div>
    </div>
  );
}

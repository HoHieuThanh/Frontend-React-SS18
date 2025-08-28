import { useMemo } from "react";

type User = {
  id: number;
  name: string;
  age: number;
};

export default function UserList() {
  const adultUsers = useMemo(() => {
    const users: User[] = [
      { id: 1, name: "Thanh", age: 19 },
      { id: 2, name: "An", age: 17 },
      { id: 3, name: "Bình", age: 22 },
      { id: 4, name: "Lan", age: 16 },
      { id: 5, name: "Huy", age: 25 },
    ];
    return users.filter((user) => user.age > 18);
  }, []);

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {adultUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
}

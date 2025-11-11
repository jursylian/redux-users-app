import { useSelector } from "react-redux";
import styles from "./UserList.module.css";

const UserList = () => {
  const users = useSelector((state) => state.users.list);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} className={styles.userItem}>
            <strong>{user.name}</strong>
            <p>{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

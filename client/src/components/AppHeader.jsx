import { useUser } from "../contexts/UserContext";

function AppHeader() {
  const { username, avatar } = useUser();

  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {username}</h2>
    </div>
  );
}

export default AppHeader;

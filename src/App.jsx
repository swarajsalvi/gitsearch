import { useState } from "react";
import Search from "./Search";
import Card from "./Card";
import "./index.css";

function App() {
  const [user, setUser] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const fetchUser = async (username) => {
    setUser(null);
    setNotFound(false);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        setNotFound(true);
        return;
      }

      const data = await response.json();
      setUser(data);
    } catch {
      setNotFound(true);
    }
  };

  return (
    <div className="app">
      <h1>GitHub User Search</h1>

      <Search onSearch={fetchUser} />

      {user && <Card user={user} />}
      {notFound && <p className="not-found">User Not Found</p>}
    </div>
  );
}

export default App;


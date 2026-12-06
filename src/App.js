import { useState } from "react";
import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";
import HomePage from "./components/HomePage";
import Prompt from "./components/Prompt";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const login = () => setLoggedIn(true);
  const logout = () => setLoggedIn(false);

  return (
    <>
      {loggedIn ? (
        <div>
          <HomePage />
          <LogoutButton logout={logout} />
        </div>
      ) : (
        <div>
          <Prompt message="You need to log in first" />
          <LoginButton login={login} />
        </div>
      )}
    </>
  );
}

export default App;

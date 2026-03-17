import React, { createContext } from "react";

const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {" "}
      {children}{" "}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthContextProvider };

import { createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const login = async (email, password) => {
    if (email === "admin@gmail.com" && password === "1234") {
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ login }}>
      {children}
    </AuthContext.Provider>
  );
};

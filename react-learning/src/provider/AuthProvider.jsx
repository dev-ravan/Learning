import { useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    console.log("AuthProvider MOUNT");

    return () => {
      console.log("AuthProvider UNMOUNT");
    };
  }, []);

  console.log("AuthProvider render:", user);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
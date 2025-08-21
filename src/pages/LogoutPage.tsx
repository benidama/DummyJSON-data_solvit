// LogoutPage.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LogoutPage = () => {
  const nav = useNavigate();

  useEffect(() => {
    localStorage.removeItem("authToken");
    nav("/login", { replace: true });
  }, [nav]);

  return <p>Logging out...</p>;
};

export default LogoutPage;

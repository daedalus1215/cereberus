import React from "react";
import { useNavigate } from "react-router-dom";
import { Register } from "./components/Register";
import { useAuth } from "../../auth/useAuth";
import styles from "./RegisterPage.module.css";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  // No catch here: the error must reach Register.tsx, which shows the
  // server's message (validation details, duplicate username). Swallowing
  // it left the form silent or guessing at the cause.
  const handleRegister = async (username: string, password: string) => {
    const success = await register(username, password);
    if (success) {
      navigate("/login", { replace: true });
    }
    return success;
  };

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className={styles.registerPage}>
      <Register onRegister={handleRegister} />
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/FakeAuthContext";

import PageNav from "../components/PageNav";
import styles from "./Login.module.css";
import { useEffect, useState } from "react";
import Button from "../components/Button";
import Message from "../components/Message";

export default function Login() {
  const { login, isAuthenticated, error } = useAuth();

  const navigate = useNavigate();

  // PRE-FILL FOR DEV PURPOSES
  const [email, setEmail] = useState("ali@example.com");
  const [password, setPassword] = useState("abcabc");

  useEffect(
    function () {
      if (isAuthenticated) navigate("/app", { replace: true });
    },
    [isAuthenticated]
  );

  return (
    <main className={styles.login}>
      <PageNav />

      <form className={styles.form}>
        <Message message={error} />
        <div className={styles.row}>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className={styles.row}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <div>
          <Button
            type="primary"
            onclick={(e) => {
              e.preventDefault();
              login(email, password);
            }}
          >
            Login
          </Button>
        </div>
      </form>
    </main>
  );
}

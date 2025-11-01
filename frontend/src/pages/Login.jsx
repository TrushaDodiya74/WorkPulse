import { useEffect } from "react";
import { testAPI } from "../services/api";

function Login() {
  useEffect(() => {
    testAPI();
  }, []);

  return <h1>Login Page</h1>;
}

export default Login;
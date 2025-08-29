import LoginForm from "@/components/Forms/login-form";
import type { MetaFunction } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [{ title: "FEUP" }, { name: "Login page", content: "Login page!" }];
};
const Login = () => {
  return <LoginForm />;
};
export default Login;

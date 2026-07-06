import LeftPanel from "../../components/auth/LeftPanel";
import LoginForm from "../../components/auth/LoginForm";

function Login() {
  return (
    <div className="min-h-screen flex">
      <LeftPanel />
      <LoginForm />
    </div>
  );
}

export default Login;
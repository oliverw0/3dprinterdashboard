import AuthCard from './login-card';
import LoginForm from './login-form';

export default function Login() {
  return (
    <AuthCard title="Login" googleSSO={true}>
      <LoginForm />
    </AuthCard>
  );
}
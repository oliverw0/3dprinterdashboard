import AuthCard from '../login/login-card';
import RegisterForm from './register-form';

export default async function Register() {
    return (
        <AuthCard title="Register" googleSSO={false}>
            <RegisterForm />
        </AuthCard>
    );
}
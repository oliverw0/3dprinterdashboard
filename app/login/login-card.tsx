import SignIn from './login-google';

interface AuthCardProps {
    title: string;
    children: React.ReactNode;
    googleSSO?: boolean;
}

export default function AuthCard({title, children, googleSSO = false}: AuthCardProps) {
    return (
        <div className="login-card">
            <h1 className="text-2xl font-bold mb-4">{title}</h1>
            {children}
            <hr className="w-full border-gray-300 my-4"></hr>
            {googleSSO && <SignIn />}
        </div>
    );
}
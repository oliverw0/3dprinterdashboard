'use client';

import Link from 'next/link';
import { login } from './login-action';
import SignIn from './login-google';

export default function LoginForm() {
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const result = await login(formData);
        if (result?.error) {
            const passwordField = form.querySelector('input[name="password"]') as HTMLInputElement;
            if (passwordField) passwordField.value = '';
            alert(result.error);
        }
    };

    return (
        <div className="flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="email" name="email" placeholder="Email" className="border border-gray-300 rounded-md p-2" />
            <input type="password" name="password" placeholder="Password" className="border border-gray-300 rounded-md p-2" />
            <div className="flex flex-row gap-4">
                <button type="submit" className="button submit-button-yellow">Sign In</button>
                <Link href="/register" className="button submit-button bg-blue-500 text-white rounded-md p-2 w-full text-center">Register</Link>
            </div>
        </form>
        </div>
    );
}   
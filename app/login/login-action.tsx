'use server';

import { signIn } from "@/auth";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        const result = await signIn('credentials', {
            email,
            password,
            redirect: false,
        });

        if (result?.error) {
            return { error: 'Invalid email or password' };
        }

        // Success - redirect to dashboard
        redirect('/dashboard');
    } catch (error) {
        // Handle redirect error (Next.js redirect throws)
        if (error && typeof error === 'object' && 'digest' in error) {
            throw error; // Re-throw redirect
        }
        return { error: 'An error occurred during login' };
    }
}
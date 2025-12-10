'use server';

import { signOut } from "@/auth";
import { redirect } from "next/navigation";

export async function logoutAction() {
    try {
        await signOut({ redirect: false });
        redirect('/login');
    } catch (error) {
        // Handle redirect error (Next.js redirect throws)
        if (error && typeof error === 'object' && 'digest' in error) {
            throw error; // Re-throw redirect
        }
        // If signOut fails, still try to redirect
        redirect('/login');
    }
}


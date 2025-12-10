import { db } from ".";
import { users } from "./schema";

export async function addUser(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;
    if (password !== confirmPassword) {
        return { error: 'Passwords do not match' };
    }
    const result = await db.insert(users).values({
        email,
        password,
        name,
    });

    return result;
}
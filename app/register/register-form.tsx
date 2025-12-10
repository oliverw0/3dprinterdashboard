import Link from 'next/link';
import { addUser } from '../db/addUser';

export default function RegisterForm() {
    return (
        <form action={addUser} className="flex flex-col gap-4">
            <input type="text" placeholder="Name" className="border border-gray-300 rounded-md p-2 w-full" name="name" />
            <input type="email" placeholder="Email" className="border border-gray-300 rounded-md p-2 w-full" name="email" />
            <input type="password" placeholder="Password" className="border border-gray-300 rounded-md p-2 w-full" name="password" />
            <input type="password" placeholder="Confirm Password" className="border border-gray-300 rounded-md p-2 w-full" name="confirmPassword" />
            <div className="flex flex-row gap-4">
                <button type="submit" className="button submit-button">Register</button>
            </div>
        </form>
    );
}


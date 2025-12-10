'use client';

import { addPrinter } from "@/app/db/addPrinter";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPrinterForm() {
    const [error, setError] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setIsPending(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const result = await addPrinter(formData);
            
            if (result?.error) {
                setError(result.error);
            } else if (result?.success) {
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setError('An unexpected error occurred');
        } finally {
            setIsPending(false);
        }
    };

    return (    
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
            <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <input
                type="text"
                name="ipaddr"
                placeholder="IP Address (e.g., 192.168.1.100)"
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <input
                type="text"
                name="api_key"
                placeholder="API Key"
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <input
                type="text"
                name="printer_uuid"
                placeholder="Printer UUID (e.g., 550e8400-e29b-41d4-a716-446655440000)"
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <input
                type="text"
                name="model"
                placeholder="Model"
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <input
                type="text"
                name="serial_number"
                placeholder="Serial Number"
                className="border border-gray-300 rounded-md p-2 w-full"
            />
            <div className="flex flex-row gap-4 items-center">
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="is_active"
                        defaultChecked={true}
                        className="w-4 h-4"
                    />
                    <span>Active</span>
                </label>
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="is_online"
                        defaultChecked={false}
                        className="w-4 h-4"
                    />
                    <span>Online</span>
                </label>
            </div>
            <textarea
                name="details"
                placeholder="Details (JSON format, optional)"
                rows={3}
                className="border border-gray-300 rounded-md p-2 w-full font-mono text-sm"
            />
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
                    <p className="font-bold">Error:</p>
                    <p>{error}</p>
                </div>
            )}
            <div className="flex flex-row gap-4">
                <button type="submit" disabled={isPending} className="button submit-button">
                    {isPending ? 'Adding...' : 'Add Printer'}
                </button>
                <Link href="/dashboard" className="button submit-button">Cancel</Link>
            </div>
        </form>
    );
}
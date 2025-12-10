import { db } from "@/app/db";
import { printers } from "@/app/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

export default async function EditPrinter({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const printerId = id;

    if (!printerId) {
        notFound();
    }

    const printerResults = await db.select().from(printers).where(eq(printers.id, printerId)).limit(1);
    
    if (printerResults.length === 0) {
        notFound();
    }

    const printer = printerResults[0];

    return (
        <div className="flex flex-col items-center justify-center h-200 text-center p-4">
            <h1 className="text-2xl font-bold mb-4">Edit Printer</h1>
            <p>Editing printer: <strong>{printer.name}</strong></p>
            <p className="text-sm text-gray-600 mt-2">Printer ID: {printer.id}</p>
            
        </div>
    );
}


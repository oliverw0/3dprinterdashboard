import { db } from "../db";
import { printers } from "../db/schema";
import PrinterCard from "./printer-card";

export default async function PrinterList() {

    const printerList = await db.select().from(printers);
    return (
        <div className="grid grid-cols-3 gap-8 ">
            {printerList.map((printer) => (
                <PrinterCard
                    key={printer.id}
                    // @ts-expect-error
                    printer={printer}
                />
            ))}
        </div>
    )
}
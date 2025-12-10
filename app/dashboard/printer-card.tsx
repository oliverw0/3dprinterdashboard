import { printers } from "../db/schema";
import Link from "next/link";

export default function PrinterCard({ printer }: { printer: typeof printers }) {
    return (
        <div className="printer-card">
            <div className="flex flex-row gap-4 justify-between items-center mb-4">
                <div className="flex flex-col gap-2 items-start">            
                    <h2 className="text-2xl font-bold">{printer.name.toString()}</h2>
                    <h6><i>{printer.model?.toString()}</i></h6>
                </div>
                <img src="https://www.3dprintergear.com.au/assets/alt_1/PRUSA_i3MK4_KIT.jpg?20240826202952" alt={printer.name.toString()} className="size-20" />
            </div>

            <hr className="my-4 border-gray-300" />

            <div className="flex flex-col gap-2 items-start">
                <p><b>IP Address:</b> {printer.ipaddr?.toString()}</p>
                <p><b>API Key:</b> {printer.api_key?.toString()}</p>
                <p><b>Printer UUID:</b> {printer.printer_uuid?.toString()}</p>
                <p><b>Model:</b> {printer.model?.toString()}</p>
                <p><b>Serial Number:</b> {printer.serial_number?.toString()}</p>
                <p><b>Active:</b> {printer.is_active?.toString()}</p>
                <p><b>Online:</b> {printer.is_online?.toString()}</p>
            </div>

            <div className="flex flex-row gap-6">
                <Link href={`/edit/printer/${printer.id}`} className="button submit-button-yellow">Edit</Link>
                <button className="button submit-button-red">Delete</button>
            </div>
        </div>
    );
}
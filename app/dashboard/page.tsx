import { auth } from "@/auth"
import Link from "next/link"
import PrinterList from "./printer-list"
 
export default async function Dashboard() {
  const session = await auth()
  if (!session) return <div>Not authenticated</div>
 
  return (
    <div className="p-4 flex flex-col items-center justify-center h-200 text-center">
      <h1>Welcome to the Printer Dashboard</h1>
      <p>This is a platform for managing 3D printers and their jobs.</p>
      <div className="flex flex-row gap-4 mb-8">
        <Link href="/add/printer" className="button submit-button">Add Printer</Link>
      </div>
      <PrinterList />
    </div>
  )
}
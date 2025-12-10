import { auth } from "@/auth"
import Logout from "../login/logout"
import Link from "next/link"
import GetAuth from "../login/get-auth"
 
export default async function NavRight() {
  const session = await GetAuth()
  
  return (
    <ul className="flex gap-4">
        {session ? (
          <>
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Logout /></li>
          </>
        ) : (
          <li><Link href="/login">Login</Link></li>
        )}
    </ul>
  )
}
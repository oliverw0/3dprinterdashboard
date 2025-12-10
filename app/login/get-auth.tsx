import { auth } from "@/auth"

export default async function GetAuth() {
    const session = await auth()
    return session
}
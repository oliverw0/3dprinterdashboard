import { logoutAction } from "./logout-action";

export default function Logout() {
    return (
        <form action={logoutAction}>
            <button type="submit" className="basic-button">Logout</button>
        </form>
    );
}

import { signIn } from "@/auth"
 
export default function SignIn() {
  return (
    <form
      action={async () => {
        'use server';
        await signIn("google")
      }}
    >
      <button type="submit" className="button submit-button">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png" alt="Google" className="w-6 h-6" />
        Sign In with Google
      </button>
    </form>
  )
} 
import { SignIn } from "@stackframe/stack";
import Link from "next/link";

export default function SignInPage(){
    return(
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from bg-gray-50 to bg-gray-100">
            <div className="max-w-md w-full space-y-8">
                <SignIn/>
                <Link href="/">Home</Link>
            </div>
        </div>
    )
}
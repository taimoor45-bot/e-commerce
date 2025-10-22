"use client"
import Link from "next/link"
import Logo from "../Shared/logo"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../../../lib/Firebase"
import { useState } from "react"
import { useRouter } from "next/navigation"

function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleGoogleSignIn = async () => {

       
    setIsLoading(true);
    try {
      const user = await signInWithPopup(auth, new GoogleAuthProvider());
      console.log("Google user:", user);
      router.push("/admin");
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
      setError("Google sign-in failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      console.log("User logged in:", userCredential.user);
      router.push("/admin");
    } catch (error) {
      console.error("Login Error:", error.message);
      setError("Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center items-center bg-gray-300 min-h-screen p-24">
      <div className="flex flex-col gap-3">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="bg-white md:min-w-[430px] w-full p-10 rounded-xl">
          <form onSubmit={handleEmailLogin}>
            <h1 className="font-bold text-xl">Login With Email</h1>

            <div className="w-full flex flex-col gap-4 justify-center items-center my-2">
              <Input
                type="email"
                placeholder="Enter your Email"
                name="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
              <Input
                type="password"
                placeholder="Enter your Password"
                name="password"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            {error && <p className="text-red-600 text-sm my-2">{error}</p>}

            <Button
              type="submit"
              className="text-white rounded-xl my-2 bg-blue-600 hover:bg-blue-600 w-full"
            >
              {isLoading ? "Loading..." : "Login"}
            </Button>

            <div className="flex justify-between gap-4">
              <Link href="/Sign-up" className="text-blue-700 font-medium text-sm">
                New? Create Account
              </Link>
              <Link href="/forgot-password" className="text-blue-700 font-medium text-sm">
                Forgot Password?
              </Link>
            </div>

            <hr className="my-2" />

            <Button
              type="button"
              className="text-black my-2 rounded-xl bg-gray-300 w-full hover:bg-gray-300"
              onClick={handleGoogleSignIn}
            >
              {isLoading ? "Loading..." : "Sign in with Google"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;

"use client";
import React, { useState } from "react";
import Logo from "../Shared/logo";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Link from "next/link";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../lib/Firebase";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loader, setLoader] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoader(true);
    try {
      
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      console.log(userCredential.user);
      router.push("/login");
    } catch (error) {
      console.error(error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="w-full flex justify-center items-center bg-gray-300 min-h-screen p-24">
      <div className="flex flex-col gap-3">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="bg-white md:min-w-[430px] w-full p-10 rounded-xl">
          <form onSubmit={handleSignup}>
            <h1 className="font-bold text-xl">Sign Up</h1>
            <div className="w-full flex flex-col gap-4 my-2">
              <Input
                type="text"
                placeholder="Enter your Name"
                name="name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
              <Input
                type="email"
                placeholder="Enter your Email"
                name="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
              <Input
                type="password"
                placeholder="Enter your Password"
                name="password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>
            <Button
              className="text-white rounded-xl my-2 bg-blue-600 hover:bg-blue-600 w-full"
              type="submit"
            >
              {loader ? "Loading..." : "Register"}
            </Button>
            <hr className="my-2" />
            <Link
              href="/login"
              className="text-blue-700 font-medium text-[10px] md:text-sm"
            >
              Already user? Sign In
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;

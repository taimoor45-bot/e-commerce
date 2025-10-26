"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { CreateAdmin } from "../../../../../lib/Fiestore/admins/read";
import { createAdmins } from "../../../../../lib/Fiestore/admins/write";
const AdminForm = () => {
  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const adminsId = searchParams.get("id");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };
  useEffect(() => {
  const fetchData = async () => {    
    setLoading(true);
    try {
      const res = await CreateAdmin({ id: adminsId as string });
      
      if (!res) {
        toast.error("admin not found");
      } else {
        setFormdata({
          name: res.name,
          email: res.email,
          
        });
      }
    } catch (error) {
      toast.error(error as string);
    }
    setLoading(false);
  };

  if (adminsId) {
    fetchData();
  }
}, [adminsId]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createAdmins({ formdata });
      setFormdata({ name: "",email:"" });
      toast.success("admin Created Successfully");
      router.push("/admin/admins");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create admins");
    }
    setLoading(false);
  };

  return (
    <div className="flex-1 bg-white rounded-xl p-4 md:w-[30%] w-full">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <h4 className="font-medium text-xl">
          {adminsId ? "Update Admins" : "Create Admins"}
        </h4>

        <div>
          <label className="block text-sm font-medium text-gray-400">
            Name <span className="text-red-400">*</span>
          </label>
          <Input
            type="text"
            name="name"
            value={formdata.name}
            onChange={handleChange}
            className="mt-1 block w-full"
          />
        </div>

       <div>
          <label className="block text-sm font-medium text-gray-400">
            Email <span className="text-red-400">*</span>
          </label>
          <Input
            type="text"
            name="email"
            value={formdata.email}
            onChange={handleChange}
            className="mt-1 block w-full"
          />
        </div>

        <Button
          type="submit"
          className="w-full mt-6 bg-black text-white font-medium text-[14px] px-4 py-2 rounded-md"
        >
          {loading ? "Loading ..." : adminsId ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
};

export default AdminForm;

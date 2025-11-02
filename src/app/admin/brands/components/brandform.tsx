"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrands } from "../../../../../lib/Fiestore/brands/write";
import { UpdateBrands } from "../../../../../lib/Fiestore/brands/read-server";


const BrandsForm = () => {
  const [formdata, setFormdata] = useState({
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const brandsId = searchParams.get("id");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

 useEffect(() => {
  const fetchData = async () => {
    if (!brandsId) return;
    
    setLoading(true);
    try {
      const res = await UpdateBrands({ id: brandsId as string });
      
      if (!res) {
        toast.error("Category not found");
      } else {
        setFormdata({
          name: res.name,
          
        });
      }
    } catch (error) {
      toast.error(error as string);
    }
    setLoading(false);
  };

  if (brandsId) {
    fetchData();
  }
}, [brandsId]);;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createBrands({ formdata });
      setFormdata({ name: "" });
      toast.success("Brand Created Successfully");
      router.push("/admin/brands");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create brand");
    }
    setLoading(false);
  };

  return (
    <div className="flex-1 bg-white rounded-xl p-4 md:w-[30%] w-full">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <h4 className="font-medium text-xl">
          {brandsId ? "Update Brand" : "Create Brand"}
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

       

        <Button
          type="submit"
          className="w-full mt-6 bg-black text-white font-medium text-[14px] px-4 py-2 rounded-md"
        >
          {loading ? "Loading ..." : brandsId ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
};

export default BrandsForm;

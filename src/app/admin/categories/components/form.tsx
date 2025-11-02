"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, {useEffect, useState } from "react";
import { createCategory } from "../../../../../lib/Fiestore/categories/write";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { updateCategory } from "../../../../../lib/Fiestore/categories/read-server";
const Form = () => {
  const [formdata, setFormdata] = useState({
    name: "",
    slug: "",
  });
 const [loading, setLoading]=useState(false);
 const searchParams = useSearchParams();
 const categoryId = searchParams.get('id');
 const router=useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

 
useEffect(() => {
  const fetchData = async () => {
    if (!categoryId) return;
    
    setLoading(true);
    try {
      const res = await updateCategory({ id: categoryId as string });
      
      if (!res) {
        toast.error("Category not found");
      } else {
        setFormdata({
          name: res.name,
          slug: res.slug,
        });
      }
    } catch (error) {
      toast.error(error as string);
    }
    setLoading(false);
  };

  if (categoryId) {
    fetchData();
  }
}, [categoryId]);
  
    const handleSubmit = async(e: React.FormEvent) => {
      setLoading(true);
    e.preventDefault();
    try {
       await createCategory({ formdata });
       setFormdata({ name: "", slug: "" });
        toast.success("Category Created Successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create category");
      
    }
     router.push('/admin/categories');
       setLoading(false);
    
  };
  return (
    <div className="flex-1 bg-white rounded-xl p-4 md:w-[30%] w-full">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <h4 className="font-medium text-xl">{categoryId? "Update category":"Create Category"}</h4>
        <div className="">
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

        <div className="">
          <label className="block text-sm font-medium text-gray-400">
            Slug <span className="text-red-400">*</span>
          </label>
          <Input
            type="text"
            name="slug"
            value={formdata.slug}
            onChange={handleChange}
            className="mt-1 block w-full"
          />
        </div>

        <div className="">
          <Button
          
            type="submit"
            className="w-full mt-6 bg-black text-white font-medium text-[14px] px-4 py-2 rounded-md"
          >
           
            {loading ? "Loading ...": categoryId? "Update":"Create "} 
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Form;

"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { createCategory } from "../../../../../lib/Fiestore/categories/write";

const Form = () => {
  const [formdata, setFormdata] = useState({
    name: "",
    slug: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async(e: React.FormEvent) => {
    
    e.preventDefault();
    try {
       await createCategory({ formdata, selectedFile });
        console.log("Code Executed");
    alert("Category Created Successfully");
    } catch (error) {
      console.error(error); 
      alert(error) 
    }

   
  };

  return (
    <div className="flex-1 bg-white rounded-xl p-4">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <h4 className="font-medium text-xl">Create Category</h4>

        <div className="">
          <label className="block text-sm font-medium text-gray-400">
            Image <span className="text-red-400">*</span>
          </label>
          <Input
            type="file"
            name="image"
            multiple
            onChange={handleFileChange}
            className="mt-1 block w-full"
          />
        </div>
        <div className="flex mt-2">
  {selectedFile && (
    <img
      src={URL.createObjectURL(selectedFile)}
      alt="Preview"
      width={70}
      height={70}
      className="rounded-md object-cover border"
    />
  )}
</div>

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
            Create
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Form;

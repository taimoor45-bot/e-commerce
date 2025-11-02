"use client";
import React from "react";
import {useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { deleteBrands } from "../../../../../lib/Fiestore/brands/write";
import { useBrands } from "../../../../../lib/Fiestore/brands/read";

const BrandList = () => {
   const  {brandData,error,isLoading}=useBrands()

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;

  return (
    <div className="md:w-[60%] p-5 flex flex-col rounded-xl">
      <h1 className="font-semibold text-xl mb-4">Brands</h1>
      <table className="overflow-y-auto">
        <thead>
          <tr>
            <th className="border-b-2 px-4 py-4 bg-white">SN</th>
            <th className="border-b-2 px-4 py-4 bg-white  ">Name</th>
            <th className="border-b-2 px-4 py-4 bg-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {brandData?.map((item, index) => (
            <Row key={item.id} item={item} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BrandList;

function Row({
  item,
  index,
}: {
  item: { id: string; name: string; slug: string };
  index: number;
}) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this brand?")) return;
    try {
      await deleteBrands(item.id);
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      toast.success("Brand Deleted Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  const updateBrand = () => {
    router.push(`/admin/brands?id=${item.id}`);
  };

  return (
    <tr key={item.id} className="p-3">
      <td className="border-b-2 px-4 py-4 bg-white text-center">{index + 1}</td>
      <td className="border-b-2 px-4 py-4 bg-white text-center font-bold text-2xl italic">{item.name}</td>
      <td>
        <div className="flex gap-4 bg-white border-b-2 px-4 py-4 justify-center">
          <Button
            className="bg-indigo-50 hover:bg-indigo-50"
            size="icon-sm"
            onClick={updateBrand}
          >
            <Edit color="red" size={13} />
          </Button>
          <Button
            className="bg-indigo-50 hover:bg-indigo-50"
            onClick={handleDelete}
            size="icon-sm"
          >
            <Trash color="black" size={13} />
          </Button>
        </div>
      </td>
    </tr>
  );
}

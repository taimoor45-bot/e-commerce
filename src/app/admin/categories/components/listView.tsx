"use client";
import React from "react";

import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { deleteCategory } from "../../../../../lib/Fiestore/categories/write";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useCategories } from "../../../../../lib/Fiestore/categories/read";
import { useQueryClient } from "@tanstack/react-query";

const ListView = () => {
  const  {categoriesData,error,isLoading}=useCategories()

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;

  return (
    <div className="md:w-[60%] p-5 flex flex-col rounded-xl">
      <h1 className="font-semibold text-xl mb-4">Categories</h1>
      <table className="overflow-y-auto">
        <thead >
          <tr className="">
            <th className="border-b-2 px-4 py-4 bg-white">SN</th>
            <th className="border-b-2 px-4 py-4 bg-white">Name</th>
            <th className="border-b-2 px-4 py-4 bg-white">Slug</th>
            <th className="border-b-2 px-4 py-4 bg-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categoriesData?.map((item, index) => (
            <Row key={item.id} item={item} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListView;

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
    if(!confirm("Are you sure you want to delete this category?")) 
      return;
    try {
      await deleteCategory(item.id);
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category Deleted Successfully");
    } catch (error) {
      console.error(error);
    }
  };
  const updateCategory = () => {
    router.push(`/admin/categories?id=${item.id}`);
  }

  return (
    <tr key={item.id} className="p-3">
      <td className="border-b-2 px-4 py-4 bg-white text-center">{index + 1}</td>
      <td className="border-b-2 px-4 py-4 bg-white text-center">{item.name}</td>
      <td className="border-b-2 px-4 py-4 bg-white text-center">{item.slug}</td>
      <td>
        <div className="flex gap-4 bg-white border-b-2 px-4 py-4 justify-center">
          <Button className="bg-indigo-50 hover:bg-indigo-50" size="icon-sm" onClick={updateCategory}>
            <Edit color="red" size={13} />
          </Button>
          <Button
            className="bg-indigo-50 hover:bg-indigo-50"
            onClick={handleDelete}
            size="icon-sm"
            color="danger"
          >
            <Trash color="black" size={13} />
          </Button>
        </div>
      </td>
    </tr>
  );
}

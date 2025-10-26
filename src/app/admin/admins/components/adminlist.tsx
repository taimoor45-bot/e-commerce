"use client";
import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, getFirestore } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { deleteAdmins } from "../../../../../lib/Fiestore/admins/write";

const AdminList = () => {
  const db = getFirestore();
  const fetchAdmin = async () => {
    const snapshot = await getDocs(collection(db, "admins"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as { name: string; email: string }),
    }));
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admins"],
    queryFn: fetchAdmin,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {(error as Error).message}</div>;

  return (
    <div className="md:w-[60%] p-5 flex flex-col rounded-xl">
      <h1 className="font-semibold text-xl mb-4">Admins</h1>
      <table className="overflow-y-auto">
        <thead>
          <tr>
            <th className="border-b-2 px-4 py-4 bg-white">SN</th>
            <th className="border-b-2 px-4 py-4 bg-white  ">Name</th>
            <th className="border-b-2 px-4 py-4 bg-white  ">Email</th>
            <th className="border-b-2 px-4 py-4 bg-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <Row key={item.id} item={item} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default  AdminList;

function Row({
  item,
  index,
}: {
  item: { id: string; name: string; email: string };
  index: number;
}) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this brand?")) return;
    try {
      await deleteAdmins(item.id);
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      toast.success("Admin Deleted Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  const updateAdmin = () => {
    router.push(`/admin/admins?id=${item.id}`);
  };

  return (
    <tr key={item.id} className="p-3">
      <td className="border-b-2 px-4 py-4 bg-white text-center">{index + 1}</td>
      <td className="border-b-2 px-4 py-4 bg-white text-center ">{item.name}</td>
      <td className="border-b-2 px-4 py-4 bg-white text-center ">{item.email}</td>

      <td>
        <div className="flex gap-4 bg-white border-b-2 px-4 py-4 justify-center">
          <Button
            className="bg-indigo-50 hover:bg-indigo-50"
            size="icon-sm"
            onClick={updateAdmin}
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

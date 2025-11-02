"use client";
import { useQuery } from "@tanstack/react-query";
import {  getDocs, collection } from "firebase/firestore";
import { db } from "../../Firebase";

export function useCategories() {
 

  const fetchCategories = async () => {
    const snapshot = await getDocs(collection(db, "categories"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as { name: string; slug: string }),
    }));
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  const categoriesData = data ?? [];
  return { categoriesData, isLoading, isError, error };
}

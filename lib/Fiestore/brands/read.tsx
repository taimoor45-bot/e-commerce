
import { useQuery } from "@tanstack/react-query";
import { getFirestore, getDocs, collection } from "firebase/firestore";

export function useBrands() {
  const db = getFirestore();

  const fetchAdmins = async () => {
    const snapshot = await getDocs(collection(db, "brands"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as { name: string; slug: string }),
    }));
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["brands"],
    queryFn: fetchAdmins,
  });
   const brandData=data??[]
  return { brandData, isLoading, isError, error };
}

import { useQuery } from "@tanstack/react-query";
import { getFirestore, getDocs, collection } from "firebase/firestore";

export function useAdmins() {
  const db = getFirestore();

  const fetchAdmins = async () => {
    const snapshot = await getDocs(collection(db, "admins"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as { name: string; email: string }),
    }));
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admins"],
    queryFn: fetchAdmins,
  });

  return { data, isLoading, isError, error };
}

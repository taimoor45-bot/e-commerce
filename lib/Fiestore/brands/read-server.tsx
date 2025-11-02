import { doc, getDoc } from "firebase/firestore";
import { db } from "../../Firebase";

export const UpdateBrands = async ({ id }: { id: string }) => {
  const data = await getDoc(doc(db, "brands", id));
  if (data.exists()) {
    return data.data();
  } else {
    return null;
  }
};

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../Firebase";

export const CreateAdmin = async ({ id }: { id: string }) => {
  const data = await getDoc(doc(db, "admins", id));
  if (data.exists()) {
    return data.data();
  } else {
    return null;
  }
};

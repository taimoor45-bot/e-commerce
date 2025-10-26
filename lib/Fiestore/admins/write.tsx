import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "../../Firebase";

export const createAdmins = async ({
  formdata,
}: {
  formdata: { name: string; email: string };
}) => {
  if (!formdata.name.trim()) {
    throw new Error("Brand name is required");
  }
   if (!formdata.email.trim()) {
    throw new Error("Brand name is required");
  }

  const newId = doc(collection(db, "ids")).id;
  await setDoc(doc(db, "admins", newId), {
    id: newId,
    ...formdata,
    createdAt: new Date(),
  });
};

export const deleteAdmins = async (id: string) => {
  if (!id) {
    throw new Error("Invalid Admin  ID");
  }

  await deleteDoc(doc(db, "admins", id));
};

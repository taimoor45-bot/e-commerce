import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "../../Firebase";

export const createBrands = async ({
  formdata,
}: {
  formdata: { name: string;};
}) => {
  if (!formdata.name.trim()) {
    throw new Error("Brand name is required");
  }
  

  const newId = doc(collection(db, "ids")).id;
  await setDoc(doc(db, "brands", newId), {
    id: newId,
    ...formdata,
    createdAt: new Date(),
  });
};

export const deleteBrands = async (id: string) => {
  if (!id) {
    throw new Error("Invalid Brand ID");
  }

  await deleteDoc(doc(db, "brands", id));
};

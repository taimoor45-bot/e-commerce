import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db} from "../../Firebase";

export const createCategory = async ({
  formdata,
 
}: {
  formdata: { name: string; slug: string };
}) => {

  if
    (!formdata.name.trim()) 
    {
    throw new Error("Category name is required");
  }
  if (!formdata.slug.trim()) 
  {
    throw new Error("Slug is required");
  }

  const newId = doc(collection(db, "ids")).id;
  await setDoc(doc(db, "categories", newId), {
    id: newId,
    ...formdata,
    createdAt: new Date(),
  });
};

export const deleteCategory = async (id: string) => {
  if(!id)
  {
    throw new Error("Invalid Category ID");
  }
 
   await deleteDoc(doc(db, "categories", id));
}; 
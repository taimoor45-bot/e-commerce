import { collection, doc, setDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "../../Firebase";

export const createCategory = async ({
  formdata,
  selectedFile,
}: {
  formdata: { name: string; slug: string };
  selectedFile: File | null;
}) => {
    if (!selectedFile) {
        throw new Error("Please upload at least  one file");
    }
    if(!formdata?.name)
    {
         throw new Error("Please upload at least  one name");
    }
     if(!formdata?.slug)
    {
         throw new Error("Please upload at least  one name");
    }
    const  newId= doc(collection(db,`ids`)).id;
    const imageRef= ref(storage,`categories/${newId}`);
    await uploadBytes(imageRef,selectedFile);
    const imageUrl= await getDownloadURL(imageRef);
    await setDoc(doc(db,`categories`,newId),{
       ...formdata,
       id:newId,
       imageUrl,
    });
}
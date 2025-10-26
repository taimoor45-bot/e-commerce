import { doc, getDoc } from "firebase/firestore"
import { db } from "../../Firebase";

export const updateCategory=async({id}:{id:string})=>{
    const data =await getDoc(doc(db,'categories',id));
    if(data.exists()){
        return data.data();
    }
    else{
        return null;
    }

}
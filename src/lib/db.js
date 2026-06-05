import { db } from "./firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";

// Saare products lane ke liye
export const getAllProducts = async () => {
  try {
    // DHYAN DEN: Firebase mein agar "Products" (P capital) hai toh yahi rahega
    const querySnapshot = await getDocs(collection(db, "Products"));
    
    if (querySnapshot.empty) {
      console.log("No documents found in Products collection");
      return [];
    }

    return querySnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Single product detail ke liye
export const getProductById = async (id) => {
  try {
    const docRef = doc(db, "Products", id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};
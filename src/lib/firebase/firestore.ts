import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./config";
import type { User as FirebaseUser } from "firebase/auth";

// Create a user document in Firestore
export const createUserDocument = async (user: FirebaseUser) => {
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const { email, displayName, uid } = user;
    try {
      await setDoc(userRef, {
        uid,
        email,
        displayName,
        createdAt: new Date(),
      });
    } catch (error) {
      console.error("Error creating user document", error);
    }
  }
};

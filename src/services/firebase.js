import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBb2SESOsryXJa6hG8CA7o_QO9W4-uUl_o",
  authDomain: "pontallink-5845f.firebaseapp.com",
  projectId: "pontallink-5845f",
  storageBucket: "pontallink-5845f.firebasestorage.app",
  messagingSenderId: "504823659379",
  appId: "1:504823659379:android:ac0cfd57f134d6bf4a2306"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

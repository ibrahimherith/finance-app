import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCjaqR-nTwbzM1Zm17CPWoVGeQX_f83syk",
  authDomain: "finance-app-6ba84.firebaseapp.com",
  projectId: "finance-app-6ba84",
  storageBucket: "finance-app-6ba84.firebasestorage.app",
  messagingSenderId: "645546184349",
  appId: "1:645546184349:web:75f7f96a908432e1f84e74",
  measurementId: "G-BDHKL7PFMT",
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

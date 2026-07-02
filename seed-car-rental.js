import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDL1cEgsm7RRshW-TvOO8HAKEXhJCRO1Cc",
  authDomain: "salah-portifolio.firebaseapp.com",
  databaseURL: "https://salah-portifolio-default-rtdb.firebaseio.com",
  projectId: "salah-portifolio",
  storageBucket: "salah-portifolio.firebasestorage.app",
  messagingSenderId: "23497611465",
  appId: "1:23497611465:web:073494224bb6cc2ad81518",
  measurementId: "G-YCLRR4WRPY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function run() {
  try {
    await addDoc(collection(db, "projects"), {
      title: "Car Rental",
      description: "A comprehensive car rental application allowing users to browse and book vehicles online.",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Firebase", "Tailwind CSS"],
      link: "https://car-rental10.netlify.app/",
      github: "",
      featured: true,
      createdAt: Date.now()
    });
    console.log("Successfully added project");
  } catch (err) {
    console.error(err);
  }
  process.exit(0);
}
run();

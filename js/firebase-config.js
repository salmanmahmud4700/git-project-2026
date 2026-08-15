const firebaseConfig = {
   apiKey: "AIzaSyDnouGJyJN0eMjSpGZ9fvLVSfTnPqMC8aM",
  authDomain: "ideal-school-chilahati.firebaseapp.com",
  databaseURL: "https://ideal-school-chilahati-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ideal-school-chilahati",
  storageBucket: "ideal-school-chilahati.firebasestorage.app",
  messagingSenderId: "935144490895",
  appId: "1:935144490895:web:2b8bd1ea57a59e24bfedfa",
  measurementId: "G-02GMV2LXPD"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const googleProvider = new firebase.auth.GoogleAuthProvider();

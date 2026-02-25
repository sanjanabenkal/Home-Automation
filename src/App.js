import { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set } from "firebase/database";
import "./App.css";

/* 🔥 Firebase Configuration (YOUR PROJECT) */
const firebaseConfig = {
  apiKey: "AIzaSyBD5mI-ZQl0ehX3Ga9cRTsGuNb8StUljdg",
  authDomain: "home-automation-91e47.firebaseapp.com",
  databaseURL:
    "https://home-automation-91e47-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "home-automation-91e47",
  storageBucket: "home-automation-91e47.firebasestorage.app",
  messagingSenderId: "119825071910",
  appId: "1:119825071910:web:4ec1176a9f392cffc58be7",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function App() {
  const [led, setLed] = useState(0);
  const [fan, setFan] = useState(0);

  /* 🔄 Read Firebase in real time */
  useEffect(() => {
    const ledRef = ref(db, "device1State");
    const fanRef = ref(db, "device2State");

    onValue(ledRef, (snapshot) => {
      setLed(snapshot.val());
    });

    onValue(fanRef, (snapshot) => {
      setFan(snapshot.val());
    });
  }, []);

  /* 🔘 Toggle functions */
  const toggleLED = () => {
    set(ref(db, "device1State"), led === 1 ? 0 : 1);
  };

  const toggleFan = () => {
    set(ref(db, "device2State"), fan === 1 ? 0 : 1);
  };

  return (
    <div className="app">
      <h1>🏠 Smart Home Automation</h1>

      <div className="card">
        <h2>💡 LED</h2>
        <p>Status: <b>{led === 1 ? "ON" : "OFF"}</b></p>
        <button onClick={toggleLED}>
          {led === 1 ? "Turn OFF" : "Turn ON"}
        </button>
      </div>

      <div className="card">
        <h2>🌀 Fan</h2>
        <p>Status: <b>{fan === 1 ? "ON" : "OFF"}</b></p>
        <button onClick={toggleFan}>
          {fan === 1 ? "Turn OFF" : "Turn ON"}
        </button>
      </div>
    </div>
  );
}
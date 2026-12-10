
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestDatabase() {
  const [message, setMessage] = useState("Checking connection...");

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from("categories")
        .select("*");

      if (error) {
        setMessage("Connection failed: " + error.message);
      } else {
        setMessage("Connected successfully! Categories found: " + data.length);
        console.log(data);
      }
    }

    testConnection();
  }, []);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>EVENTOUS Database Test</h1>
      <p>{message}</p>
    </main>
  );
}

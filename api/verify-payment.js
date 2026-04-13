import crypto from "crypto";
import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Firebase config (Synchronized with frontend firebase.js)
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
};

// Defensive Initialization
function getDB() {
  if (!process.env.VITE_FIREBASE_API_KEY) {
    throw new Error("Missing VITE_FIREBASE_API_KEY in environment variables");
  }
  let app;
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  return getFirestore(app);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).end();
  }

  const {
    payment_id,
    order_id,
    signature,
    uid,
    plan
  } = req.body;

  console.log(`Processing verification for UID: ${uid}, Payment: ${payment_id}`);

  if (!payment_id || !uid) {
    return res.status(400).json({ success: false, error: "Missing payment_id or uid" });
  }

  try {
    const db = getDB();

    // Verification Logic
    if (order_id && signature) {
      console.log("Verifying signature...");
      const body = order_id + "|" + payment_id;
      const secret = process.env.RAZORPAY_SECRET;
      
      if (!secret) {
        throw new Error("RAZORPAY_SECRET is missing on the server");
      }

      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(body)
        .digest("hex");

      if (expectedSignature !== signature) {
        return res.status(400).json({ success: false, error: "Invalid signature" });
      }
    } else {
      // Fallback: Fetch payment from Razorpay API
      console.log("Verifying via Razorpay API fetch...");
      const key = process.env.VITE_RAZORPAY_KEY;
      const secret = process.env.RAZORPAY_SECRET;
      
      if (!key || !secret) {
        throw new Error(`Missing Razorpay credentials (Key: ${key ? "YES" : "NO"}, Secret: ${secret ? "YES" : "NO"})`);
      }

      const auth = Buffer.from(`${key}:${secret}`).toString("base64");
      const rzpRes = await fetch(`https://api.razorpay.com/v1/payments/${payment_id}`, {
        headers: { Authorization: `Basic ${auth}` }
      });
      
      if (!rzpRes.ok) {
        const errorData = await rzpRes.json().catch(() => ({}));
        throw new Error(`Razorpay API Error: ${rzpRes.status} - ${errorData.error?.description || "Unknown error"}`);
      }
      
      const data = await rzpRes.json();
      if (data.status !== "authorized" && data.status !== "captured") {
        return res.status(400).json({ success: false, error: `Payment status is ${data.status}, expected authorized or captured` });
      }
    }

    // Success: Update Firestore
    const durationDays = plan === "yearly" ? 365 : 30;
    const expiryTime = Date.now() + durationDays * 24 * 60 * 60 * 1000;

    await setDoc(doc(db, "users", uid), {
      premium: true,
      premiumExpiry: expiryTime,
    }, { merge: true });

    console.log(`Success: Premium activated for ${uid}`);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Verification Error:", err.message);
    return res.status(500).json({ 
      success: false, 
      error: `Server Error: ${err.message}`,
      details: "Please ensure environment variables are correctly set in Vercel."
    });
  }
}
import crypto from "crypto";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Firebase config (Synchronized with frontend firebase.js)
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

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

  if (!payment_id || !uid) {
    return res.status(400).json({ success: false, error: "Missing fields" });
  }

  try {
    // If tracking via signature (with backend order generation)
    if (order_id && signature) {
      const body = order_id + "|" + payment_id;
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_SECRET || "")
        .update(body)
        .digest("hex");

      if (expectedSignature !== signature) {
        return res.status(400).json({ success: false, error: "Invalid signature" });
      }
    } else {
      // Simplified frontend-only flow without orders - fallback to fetching payment status directly
      const key = process.env.VITE_RAZORPAY_KEY || process.env.RAZORPAY_KEY_ID;
      const secret = process.env.RAZORPAY_SECRET;
      
      if (key && secret) {
        const auth = Buffer.from(`${key}:${secret}`).toString("base64");
        const rzpRes = await fetch(`https://api.razorpay.com/v1/payments/${payment_id}`, {
          headers: { Authorization: `Basic ${auth}` }
        });
        
        if (!rzpRes.ok) {
           return res.status(400).json({ success: false, error: "Payment verification failed" });
        }
        
        const data = await rzpRes.json();
        if (data.status !== "authorized" && data.status !== "captured") {
           return res.status(400).json({ success: false, error: "Payment not captured" });
        }
      }
    }

    // Determine expiry duration (30 days or 365 days)
    const durationDays = plan === "yearly" ? 365 : 30;
    const expiryTime = Date.now() + durationDays * 24 * 60 * 60 * 1000;

    await setDoc(doc(db, "users", uid), {
      premium: true,
      premiumExpiry: expiryTime,
    }, { merge: true });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Verification Error:", err);
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
}
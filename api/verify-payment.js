import crypto from "crypto";
import admin from "firebase-admin";

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  try {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY 
      ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') 
      : undefined;

    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
    });
    console.log("Firebase Admin Initialized");
  } catch (err) {
    console.error("Firebase Admin Init Error:", err.message);
  }
}

const db = admin.firestore();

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

  console.log(`Processing admin verification for UID: ${uid}, Payment: ${payment_id}`);

  if (!payment_id || !uid) {
    return res.status(400).json({ success: false, error: "Missing payment_id or uid" });
  }

  try {
    // 1. Check for required environment variables
    if (!process.env.FIREBASE_PRIVATE_KEY || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PROJECT_ID) {
      throw new Error("Missing Admin SDK credentials (PRIVATE_KEY, CLIENT_EMAIL, or PROJECT_ID)");
    }

    // 2. Verification Logic
    if (order_id && signature) {
      console.log("Verifying signature...");
      const body = order_id + "|" + payment_id;
      const secret = process.env.RAZORPAY_SECRET;
      
      if (!secret) throw new Error("RAZORPAY_SECRET is missing on the server");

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
      const key = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY;
      const secret = process.env.RAZORPAY_SECRET;
      
      if (!key || !secret) {
        throw new Error(`Missing Razorpay credentials (Key ID or Secret)`);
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

    // 3. Success: Update Firestore using Admin SDK (bypasses rules)
    const durationDays = plan === "yearly" ? 365 : 30;
    const expiryTime = Date.now() + durationDays * 24 * 60 * 60 * 1000;

    await db.collection("users").doc(uid).set({
      premium: true,
      premiumExpiry: expiryTime,
    }, { merge: true });

    console.log(`Success: Premium activated for ${uid} (via Admin SDK)`);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Verification Error:", err.message);
    return res.status(500).json({ 
      success: false, 
      error: `Server Error: ${err.message}`,
      details: "Check Vercel environment variables for Admin SDK credentials."
    });
  }
}
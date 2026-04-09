# Dayleaf — The Daily Focus Board 📝

**[🌍 APP LINK : dayleaf.vercel.app](https://dayleaf.vercel.app/)**

*Plan your day. Let it go. Start fresh tomorrow.*

*Not a productivity app. A daily reset.*

Dayleaf is a minimalist daily focus board that resets every 24 hours — designed to feel like a premium notebook, not an app.

## 🤔 Why Dayleaf?

Most productivity apps try to manage your life.  
Dayleaf helps you focus on today.  

No clutter. No backlog. No pressure.  
Just a fresh start — every single day.

## ✨ Features

- **3 Main Tasks** — Focus only on what truly matters.
- **5 Small Tasks** — Capture quick wins without clutter.
- **24-Hour Reset** — Every day starts with a clean slate.
- **Privacy First** — Your tasks never leave your device. Ever.
- **Dayleaf Premium** — Unlock refined themes, typography, and seamless cross-device access.
- **Effortless Login** — One-click Google sign-in with secure payment verification.

## 🎨 Design Philosophy

Dayleaf is designed to feel like paper — calm, intentional, and distraction-free.

- **Background:** `#FDFCF9` (warm off-white, like real paper)
- **Text:** `#2A2A2A` (soft black, easy on the eyes)
- **Secondary:** `#6B6B6B` (labels, counters)
- **Accent:** `#D6D3CD` (checkboxes, dividers)
- **Core Typography:** Playfair Display (headings) + Inter (body)

## 📁 Project Architecture

- **Firebase** → Handles authentication and premium verification only
- **Device Storage** → Stores all user content locally for speed and privacy

```text
src/
├── components/
│   ├── AuthModal.jsx       # Google sign-in wrapper
│   ├── UpgradeModal.jsx    # Premium checkout flows
│   ├── Sidebar.jsx         # Global settings and theme selectors
│   ├── TaskRow.jsx         # Single task with 'Thanos-snap' animations
│   └── CompletedArea.jsx   # Completed tasks visual sink
├── context/
│   └── AuthContext.jsx     # Firebase auth state & methods
├── hooks/
│   ├── useTasks.js         # LocalStorage boundary + 24-hr midnight logic
│   ├── useTheme.js         # Real-time Theme setter
│   └── useFont.js          # Real-time Typography setter
├── firebase.js             # Client application config
├── App.jsx                 # Core UI boundary & secure premium checking
└── main.jsx                # React root
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see the app!

### Environment Setup
Create a `.env` file at the root:
```env
# Payments
VITE_RAZORPAY_KEY=your_razorpay_key

# Firebase settings configured inside firebase.js
```

## 🛠 Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS v4
- **Database (Auth/Premium only):** Firebase Firestore + Auth
- **User Payload Data:** Strict LocalStorage
- **Payments:** Razorpay Server-Verified Flows

## 💎 Dayleaf Premium

Dayleaf Premium enhances your daily ritual with a growing library of beautifully crafted themes and typography.

**Beautiful Themes**
- 🌲 Dark Forest | 🌅 Sunset Breeze | 📜 Vintage Paper
- 🌤️ Blue Sky | 🌸 Pink Rose | 🌙 Black Night
- 🍷 Red Wine | ☀️ Yellow Day | ✨ ...and more

**Elegant Typography**
- ✒️ Classic Serifs | 📝 Clean Sans | 🖨️ Architecture Mono | 🖋️ Smooth Handwriting

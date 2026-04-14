# Dayleaf — The Daily Focus Board 📝

**[🌍 WEB APP : dayleaf.vercel.app](https://dayleaf.vercel.app/)**

*Plan your day. Let it go. Start fresh tomorrow.*

Dayleaf is a minimalist daily focus board that resets every 24 hours — designed to feel like a premium notebook, not a productivity app. It helps you clear your mind and focus on what matters today, without the weight of yesterday's backlog.

## ✨ Features

- **The Power of Limitations** — 3 Main Tasks and 5 Small Tasks. If it doesn't fit, it shouldn't be on your list today.
- **24-Hour Reset** — Every day starts with a clean slate. No carry-over, no pressure.
- **Privacy First** — Your daily tasks are stored locally on your device.
- **Premium Customization** — Unlock curated themes and typography to match your mood.
- **Mobile Ready** — Built with Capacitor for a native-feel experience on Android.
- **Global Sync** — Optional Firebase integration to maintain your Premium status across devices.

## 🎨 Design Philosophy

Dayleaf is designed to feel like paper — calm, intentional, and distraction-free.

- **Aesthetic:** Warm off-whites, soft blacks, and intentional whitespace.
- **Typography:** Premium serif headings (Playfair Display) paired with clean UI sans (Inter).
- **Feedback:** Subtle micro-animations and "Thanos-snap" completion effects.

## 📁 Project Architecture

```text
├── api/                    # Serverless Payment Verification (Vercel)
│   └── verify-payment.js   # HMAC signature & Razorpay API verification
├── android/                # Capacitor Android Project files
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx     # Firebase Auth layer
│   │   ├── Sidebar.jsx       # Settings, Themes, and Font selectors
│   │   ├── TaskRow.jsx       # Interactive task component
│   │   └── UpgradeModal.jsx  # Premium subscription flow
│   ├── context/
│   │   └── AuthContext.jsx   # Auth state management
│   ├── hooks/
│   │   ├── useTasks.js       # LocalStorage + Midnight reset logic
│   │   ├── useTheme.js       # Theme switching system
│   │   └── useFont.js        # Typography loading system
│   ├── Landing.jsx           # Premium landing page
│   ├── themes.js             # Theme color definitions
│   ├── fonts.js              # Typography metadata
│   ├── App.jsx               # Core application boundary
│   └── main.jsx              # React entry point
└── firebase.js               # Firebase Client initialization
```

## 🛠 Tech Stack

- **Frontend:** React + Vite + Tailwind CSS v4
- **Mobile:** Capacitor (Android)
- **Backend:** Node.js (Vercel Serverless Functions)
- **Database:** Firebase Firestore (Subscription metadata only)
- **Auth:** Firebase Authentication (Google)
- **Payments:** Razorpay (Server-Side Verification)

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/dayleaf.git

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup

Create a `.env` file in the root directory and populate it with your credentials:

```env
# Frontend Config (Vite)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_RAZORPAY_KEY=your_razorpay_public_key

# Backend Config (Serverless)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_admin_email
FIREBASE_PRIVATE_KEY="your_private_key_string"
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_secret
```

## 💎 Dayleaf Premium

Enhance your ritual with refined aesthetics:

- **Themes:** Vintage Paper, Dark Forest, Sunset Breeze, Black Night, Red Wine, and more.
- **Typography:** Classic Serifs, Architecture Mono, and Smooth Handwriting.
- **Support:** Your contribution keeps Dayleaf independent and ad-free.


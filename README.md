# 🧠 NeuroScanAI – Brain Tumor Detection AI

NeuroScanAI is an AI-powered web application that detects brain tumors from MRI scans using a custom-trained computer vision model. The system features a clean, modern interface and provides treatment recommendations based on detected tumor types.

Built on a base44 starter foundation, the project was extended with a custom AI detection pipeline, interactive UI, and treatment recommendation flow.

## 🚀 Features

- Real-time brain tumor detection using a Roboflow YOLOv8 model
- MRI image upload and live preview
- Bounding boxes with confidence scores
- Classification of multiple tumor types
- Interactive treatment recommendation screen
- Smooth UI animations with Framer Motion
- Fully frontend-based (no backend required)

## 🖥️ Tech Stack

- React + TypeScript
- Tailwind CSS
- Framer Motion
- Vite
- Roboflow Hosted Inference API
- base44 (project base/starter)

## 📂 Project Structure

```
├── components/
│   ├── GooeyNav.tsx
│   ├── Squares.tsx
│   ├── Loader.tsx
│   ├── Header.tsx
│   └── ...
├── pages/
│   ├── Analysis.tsx
│   ├── TreatmentPlan.tsx
│   ├── AboutUs.tsx
│   └── Home.tsx
├── App.tsx
├── main.tsx
└── styles/
    └── globals.css
```

## 🧪 How It Works

1. User uploads an MRI scan
2. The image is sent to the Roboflow Hosted Inference API
3. YOLOv8 detects tumor regions
4. Bounding boxes and labels appear on the UI
5. User selects a tumor type to view customized treatment guidance

## ⚙️ Setup Instructions

### 1. Add environment variables

Create a file named `.env.local` in the project root and add:

```
GEMINI_API_KEY=your_api_key
```

### 2. Install dependencies and run the development server

```bash
npm install
npm run dev
```

## 🌐 Live Demo

Hosted at: [https://neuroscan-ai-seven.vercel.app/](https://neuroscan-ai-seven.vercel.app/)

## 💡 Motivation

NeuroScanAI aims to make early tumor screening accessible by combining modern web development with trained AI models. The goal is to support students, researchers, and healthcare learners with an efficient tool for MRI interpretation.

## 👥 Team — Mind Blasters

| Name               | Role            |
| ------------------ | --------------- |
| **Kevin Santhosh** | Lead Developer  |
| **Akash Harish**   | Developer       |

## ⚠️ Disclaimer

This tool is intended for educational and research purposes only and is not a substitute for professional medical diagnosis.

## 📜 License

Apache License 2.0"# neuroscan-ai" 

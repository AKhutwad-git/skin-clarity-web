# 🩺 Skin Clarity

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/frank-32one/skin-clarity-web)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/frank-32one/skin-clarity-web)

## 📖 Description

**Skin Clarity** is a state-of-the-art web application designed to assist in the early detection and classification of skin diseases. Utilizing deep learning models trained on the **HAM10000 dataset**, the platform provides users with an automated preliminary assessment of skin lesions across seven distinct categories, including Melenoma and Basal Cell Carcinoma.

Built for both patients seeking initial clarity and healthcare professionals looking for a supportive diagnostic tool, Skin Clarity bridge the gap between AI innovation and dermatological health.

## 🚀 Features

*   **AI-Powered Classification**: Real-time identification of 7 core skin lesion types.
*   **High Accuracy**: Leverages transfer learning with **MobileNetV2** for robust performance.
*   **Intuitive UI/UX**: Modern, responsive interface built with React and Shadcn UI.
*   **Instant Results**: Upload an image and get a confidence-based diagnostic breakdown in seconds.
*   **Privacy First**: Secure image handling with clear medical disclaimers and privacy guidelines.
*   **Educational Resources**: Built-in sections for understanding skin health and privacy.

## 🛠️ Tech Stack

*   **Frontend**: Vite, React 18, TypeScript, Tailwind CSS, Shadcn UI, Radix UI, TanStack Query.
*   **Backend**: Python 3.10+, FastAPI, Uvicorn.
*   **Machine Learning**: TensorFlow 2.x, Keras, NumPy, Pillow.
*   **Dataset**: HAM10000 (Human Against Machine).

## 📂 Project Structure

```text
skin-clarity-web/
├── backend/                # FastAPI server & ML model
│   ├── main.py             # API endpoints
│   ├── model.py            # ML inference logic
│   └── model.h5            # Pre-trained TensorFlow model
├── dataset/                # HAM10000 training data
├── public/                 # Static assets
├── src/                    # React frontend source
│   ├── components/         # Shadcn & custom UI components
│   ├── pages/              # App views (Home, Predict, Results)
│   └── lib/                # Utility functions
├── train_model.py          # Model training script
├── prepare_dataset.py      # Data preprocessing script
├── package.json            # Frontend dependencies
└── vite.config.ts          # Vite configuration
```

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/frank-32one/skin-clarity-web.git
cd skin-clarity-web
```

### 2. Frontend Setup
```bash
npm install
```

### 3. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install fastapi uvicorn tensorflow numpy pillow
```

## ▶️ Usage

### 1. Start the Backend
```bash
# From the /backend directory
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
# From the root directory
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🔐 Environment Variables

No specific environment variables are required for basic local execution. For production deployments, ensure `CORS` origins in `backend/main.py` are restricted to your production domain.

## 📸 Screenshots / Demo

### 🏠 Landing Page
*A sleek, modern hero section introducing the AI diagnostic tool.*

### 🔍 Analysis Interface
*Simple drag-and-drop area for lesion image uploads.*

### 📊 Results Dashboard
*Detailed breakdown of classification confidence with clear visual indicators.*

## 🧪 Testing

### Frontend Linting
```bash
npm run lint
```

### Backend Health Check
```bash
curl http://localhost:8000/health
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👤 Author

**Frank**
*   GitHub: [frank-32one](https://github.com/frank-32one)
*   Project Link: [skin-clarity-web](https://github.com/frank-32one/skin-clarity-web)

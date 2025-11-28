# Medical Report AI Analyzer

A full-stack application that analyzes medical reports using AI to extract and interpret health parameters.

## Features

- Upload medical reports (image/PDF)
- OCR text extraction using Tesseract.js
- AI-powered analysis using Groq API with LLaMA 3.1/70B
- Structured health insights with visualizations
- Responsive UI with Tailwind CSS

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **OCR**: Tesseract.js
- **AI**: Groq API (LLaMA 3.1/70B)
- **Database**: MongoDB (optional)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```
3. Create `.env` files in both `backend` and `frontend` directories
4. Start the development servers

## Environment Variables

### Backend (`.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/medai
GROQ_API_KEY=your_groq_api_key
```

### Frontend (`.env`)
```
VITE_API_URL=http://localhost:5000/api
```

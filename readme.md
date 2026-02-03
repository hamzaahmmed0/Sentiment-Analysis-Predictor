# Sentiment Analysis Web Application

A full-stack web application that analyzes the sentiment of text input using AI. Built with FastAPI backend and React frontend.

## 🎯 Project Overview

This application uses a pre-trained DistilBERT model from HuggingFace to determine whether a given text expresses positive or negative sentiment, along with a confidence score.

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern Python web framework for building APIs
- **HuggingFace Transformers**: Pre-trained NLP models
- **PyTorch**: Deep learning framework
- **Uvicorn**: ASGI server for running FastAPI

### Frontend
- **React**: JavaScript library for building user interfaces
- **Vite**: Fast build tool and development server
- **Fetch API**: For making HTTP requests to backend

## 🧠 How It Works

### Backend Process:
1. **Model Loading**: On startup, the server loads a pre-trained DistilBERT sentiment analysis model
2. **API Endpoint**: Exposes `/analyze` endpoint that accepts text input
3. **Analysis**: The AI model processes the text and returns:
   - Sentiment label (POSITIVE/NEGATIVE)
   - Confidence score (0-100%)
4. **CORS Configuration**: Allows frontend (different port) to communicate with backend

### Frontend Process:
1. **User Input**: User types or pastes text into textarea
2. **API Request**: Sends POST request to backend with the text
3. **Response Handling**: Receives sentiment analysis results
4. **Display**: Shows results with color-coded sentiment and confidence percentage

### Data Flow:
```
User Input → React Frontend → HTTP Request → FastAPI Backend 
→ AI Model (DistilBERT) → Analysis Result → JSON Response 
→ Frontend Display → User sees result
```

## 📁 Project Structure
```
Sentiment-Analysis/
├── frontend/              # React application
│   ├── src/
│   │   ├── App.jsx       # Main React component
│   │   ├── App.css       # Styling
│   │   └── main.jsx      # React entry point
│   ├── package.json      # Node dependencies
│   └── vite.config.js    # Vite configuration
├── datasets/             # Data files (if any)
├── app.py               # FastAPI backend
├── requirements.txt     # Python dependencies
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- pip (Python package manager)
- npm or yarn

### Backend Setup

1. **Install Python dependencies:**
```bash
   pip install -r requirements.txt
```

2. **Start the FastAPI server:**
```bash
   uvicorn app:app --reload
```

3. **Verify backend is running:**
   - Open browser: http://127.0.0.1:8000
   - API docs: http://127.0.0.1:8000/docs

   **Note**: First run will download the AI model (~250MB) from HuggingFace

### Frontend Setup

1. **Navigate to frontend folder:**
```bash
   cd frontend
```

2. **Install dependencies:**
```bash
   npm install
```

3. **Start development server:**
```bash
   npm run dev
```

4. **Open in browser:**
   - Usually: http://localhost:5173

## 💡 Usage

1. Ensure both backend and frontend servers are running
2. Open the React app in your browser
3. Type or paste text into the input area
4. Click "Analyze Sentiment"
5. View the results:
   - Green for positive sentiment
   - Red for negative sentiment
   - Confidence percentage

### Example Inputs:
- **Positive**: "I love this product! It's amazing and works perfectly!"
- **Negative**: "This is terrible. I'm very disappointed with the quality."
- **Mixed**: "The product is okay, but the customer service is awful."

## 🔑 Key Features

- ✅ Real-time sentiment analysis using AI
- ✅ Clean, professional, responsive UI
- ✅ Confidence score percentage
- ✅ Error handling and validation
- ✅ Loading states during analysis
- ✅ CORS-enabled for secure cross-origin requests

## 🎓 Technical Concepts

### What is Sentiment Analysis?
Sentiment analysis (opinion mining) uses NLP to determine whether text expresses positive, negative, or neutral emotions.

### DistilBERT Model
- Smaller, faster version of BERT (Bidirectional Encoder Representations from Transformers)
- Pre-trained on millions of text examples
- Fine-tuned specifically for sentiment classification
- 97% accuracy on sentiment tasks

### API Architecture
- **RESTful API**: Uses standard HTTP methods (GET, POST)
- **JSON**: Data exchange format
- **Async Processing**: Non-blocking operations for better performance

## 🐛 Troubleshooting

### Backend Issues:
- **Port 8000 already in use**: Kill the process or use a different port
- **Model download fails**: Check internet connection
- **Import errors**: Ensure all dependencies are installed

### Frontend Issues:
- **Cannot connect to backend**: Verify backend is running on port 8000
- **CORS errors**: Check CORS middleware configuration in `app.py`
- **Build errors**: Delete `node_modules` and run `npm install` again

## 📝 API Documentation

### Endpoint: POST /analyze

**Request:**
```json
{
  "text": "Your text here"
}
```

**Response:**
```json
{
  "text": "Your text here",
  "sentiment": "positive",
  "confidence": 99.87,
  "label": "POSITIVE"
}
```

**Status Codes:**
- `200`: Success
- `400`: Invalid input (empty text)
- `500`: Server error
- `503`: Model not loaded

## 🔮 Future Enhancements

- [ ] Add neutral sentiment detection
- [ ] Support for multiple languages
- [ ] Batch text analysis
- [ ] Historical analysis dashboard
- [ ] Export results to CSV/JSON
- [ ] User authentication
- [ ] Save analysis history

## 📄 License

This project is open source and available for educational purposes.
technical interviews.

## 🙏 Acknowledgments

- HuggingFace for the pre-trained models
- FastAPI for the excellent framework
- React team for the frontend library
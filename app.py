from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Sentiment Analysis API",
    description="API for analyzing text sentiment",
    version="1.0.0"
)

# Configure CORS - allows React app to make requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite uses 5173, CRA uses 3000
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model - defines expected input structure
class TextInput(BaseModel):
    text: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "text": "I love this product! It's amazing!"
            }
        }

# Response model - defines output structure
class SentimentResponse(BaseModel):
    text: str
    sentiment: str
    confidence: float
    label: str

# Initialize sentiment analysis pipeline (loads pre-trained model)
# This happens once when the server starts
try:
    logger.info("Loading sentiment analysis model...")
    sentiment_analyzer = pipeline(
        "sentiment-analysis",
        model="distilbert-base-uncased-finetuned-sst-2-english"
    )
    logger.info("Model loaded successfully!")
except Exception as e:
    logger.error(f"Failed to load model: {str(e)}")
    sentiment_analyzer = None

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Sentiment Analysis API is running",
        "status": "healthy",
        "model_loaded": sentiment_analyzer is not None
    }

@app.post("/analyze", response_model=SentimentResponse)
async def analyze_sentiment(input_data: TextInput):
    """
    Analyze sentiment of input text
    
    Args:
        input_data: TextInput object containing text to analyze
        
    Returns:
        SentimentResponse with sentiment analysis results
    """
    
    # Check if model is loaded
    if sentiment_analyzer is None:
        raise HTTPException(
            status_code=503,
            detail="Sentiment analysis model is not available"
        )
    
    # Validate input
    if not input_data.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Text input cannot be empty"
        )
    
    try:
        # Perform sentiment analysis
        result = sentiment_analyzer(input_data.text)[0]
        
        # Extract results
        label = result['label']  # POSITIVE or NEGATIVE
        confidence = result['score']  # Confidence score (0-1)
        
        # Create response
        return SentimentResponse(
            text=input_data.text,
            sentiment=label.lower(),
            confidence=round(confidence * 100, 2),  # Convert to percentage
            label=label
        )
        
    except Exception as e:
        logger.error(f"Error during sentiment analysis: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing sentiment: {str(e)}"
        )

# Run with: uvicorn app:app --reload
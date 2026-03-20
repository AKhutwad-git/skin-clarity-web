from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from model import load_skin_model, predict_image

# (This lifespan manager is the modern way to handle startup)
@asynccontextmanager
async def lifespan(app: FastAPI):
    # On startup
    load_skin_model()
    yield
    # On shutdown (if you had cleanup)

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows your frontend to call the API
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/api/v1/predict")
async def handle_prediction(file: UploadFile = File(...)):
    """
    This is the main endpoint. It receives the image,
    gets the prediction, and returns the JSON.
    """
    try:
        # Read the image bytes from the uploaded file
        image_bytes = await file.read()
        
        # Call the prediction function from model.py
        prediction_results = predict_image(image_bytes)
        
        return prediction_results
    
    except Exception as e:
        # Log the error (important for debugging)
        print(f"Error during prediction: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")
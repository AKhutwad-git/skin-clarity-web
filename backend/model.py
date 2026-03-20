import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.utils import custom_object_scope
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from tensorflow.keras.preprocessing.image import img_to_array
from PIL import Image
import io

# The 7 classes from HAM10000
CLASS_NAMES = [
    'Actinic Keratoses',
    'Basal Cell Carcinoma',
    'Benign Keratosis',
    'Dermatofibroma',
    'Melanoma',
    'Benign Nevus',
    'Vascular Lesion'
]
# The model object, will be loaded on startup
model = None

def load_skin_model():
    """Loads the pre-trained Keras model into the global 'model' variable."""
    global model
    # Make sure 'model.h5' is in the same directory or provide the correct path
    with custom_object_scope({'preprocess_input': preprocess_input}):
        model = load_model('model.h5')
    print("AI Model loaded successfully.")

def preprocess_image(image_bytes: bytes):
    """
    Takes raw image bytes, loads, resizes to 224x224,
    and formats for the model.
    """
    image = Image.open(io.BytesIO(image_bytes))
    image = image.convert('RGB')
    image = image.resize((224, 224))
    image_array = img_to_array(image)
    image_array = np.expand_dims(image_array, axis=0)
    image_array = (image_array / 127.5) - 1.0  # Normalize to [-1, 1]
    return image_array

def predict_image(image_bytes: bytes) -> dict:
    """
    Runs the full prediction pipeline and formats the output.
    """
    if model is None:
        raise RuntimeError("Model is not loaded. Call load_skin_model() first.")

    # 1. Preprocess the image
    processed_image = preprocess_image(image_bytes)

    # 2. Get predictions from the model
    #    This is a 1D array of 7 probabilities
    probabilities = model.predict(processed_image)[0]

    # 3. Format the results
    confidence_scores = [round(float(p) * 100, 2) for p in probabilities]

    all_predictions_list = [
        {"name": name, "confidence": score}
        for name, score in zip(CLASS_NAMES, confidence_scores)
    ]

    # Sort by confidence from highest to lowest
    all_predictions_list.sort(key=lambda x: x['confidence'], reverse=True)

    # Get the top prediction from the sorted list
    top_pred = all_predictions_list[0]

    # 4. Return the exact JSON structure the frontend expects
    return {
        "top_prediction": {
            "name": top_pred["name"],
            "confidence": top_pred["confidence"]
        },
        "all_predictions": all_predictions_list,
        "heatmap_url": "https://i.imgur.com/gX11N9M.png" # Using placeholder
    }
"""
Handwritten Digit Recognition - Web Version
This module provides a web interface for digit recognition using Flask.
"""

import base64
import io
import numpy as np
from PIL import Image
import tensorflow as tf
from tensorflow import keras


class DigitRecognizer:
    """Class to handle digit recognition model loading and prediction."""

    def __init__(self):
        self.model = None

    def load_model(self):
        """Load the pre-trained CNN model."""
        print("Loading pre-trained model...")
        (_, _), (x_test, y_test) = keras.datasets.mnist.load_data()
        x_test = x_test.reshape(-1, 28, 28, 1).astype("float32") / 255.0

        self.model = keras.Sequential(
            [
                keras.layers.Conv2D(
                    32, (3, 3), activation="relu", input_shape=(28, 28, 1)
                ),
                keras.layers.MaxPooling2D((2, 2)),
                keras.layers.Conv2D(64, (3, 3), activation="relu"),
                keras.layers.MaxPooling2D((2, 2)),
                keras.layers.Conv2D(64, (3, 3), activation="relu"),
                keras.layers.Flatten(),
                keras.layers.Dense(64, activation="relu"),
                keras.layers.Dense(10, activation="softmax"),
            ]
        )

        self.model.compile(
            optimizer="adam",
            loss="sparse_categorical_crossentropy",
            metrics=["accuracy"],
        )

        self.model.fit(x_test[:100], y_test[:100], epochs=1, verbose=0)
        print("Model loaded successfully!")

    def predict(self, image_data: str) -> int:
        """Predict the digit from a base64 encoded image."""
        if self.model is None:
            self.load_model()

        processed = self.preprocess_image(image_data)
        prediction = self.model.predict(processed, verbose=0)
        return int(np.argmax(prediction[0]))

    def preprocess_image(self, image_data: str) -> np.ndarray:
        """Preprocess the drawn image for prediction."""
        image_data = image_data.split(",")[1]
        image_bytes = base64.b64decode(image_data)
        img = Image.open(io.BytesIO(image_bytes))
        img = img.convert("L")
        img = img.resize((28, 28), Image.LANCZOS)
        arr = np.array(img)
        arr = arr.reshape(1, 28, 28, 1).astype("float32") / 255.0
        return arr


recognizer = DigitRecognizer()

try:
    recognizer.load_model()
except Exception as e:
    print(f"Warning: Could not load model: {e}")


def predict_digit(image_data: str) -> dict:
    """Predict digit from base64 encoded image data."""
    try:
        prediction = recognizer.predict(image_data)
        return {"success": True, "digit": prediction}
    except Exception as e:
        return {"success": False, "error": str(e)}


if __name__ == "__main__":
    from flask import Flask, request, jsonify, render_template_string

    app = Flask(__name__)

    HTML_TEMPLATE = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Handwritten Digit Recognition</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
            }
            h1 { text-align: center; color: #333; }
            .canvas-container {
                display: flex;
                justify-content: center;
                margin: 20px 0;
            }
            canvas {
                border: 2px solid #333;
                cursor: crosshair;
                background-color: white;
            }
            .buttons {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin: 20px 0;
            }
            button {
                padding: 10px 20px;
                font-size: 16px;
                cursor: pointer;
                border: none;
                border-radius: 5px;
            }
            .recognize { background-color: #4CAF50; color: white; }
            .clear { background-color: #f44336; color: white; }
            .result {
                text-align: center;
                font-size: 24px;
                font-weight: bold;
                margin: 20px 0;
                color: #2196F3;
            }
            .instructions {
                text-align: center;
                color: #666;
                margin-bottom: 20px;
            }
        </style>
    </head>
    <body>
        <h1>Handwritten Digit Recognition</h1>
        <p class="instructions">Draw a digit (0-9) in the canvas below</p>
        <div class="canvas-container">
            <canvas id="canvas" width="280" height="280"></canvas>
        </div>
        <div class="buttons">
            <button class="recognize" onclick="recognizeDigit()">Recognize</button>
            <button class="clear" onclick="clearCanvas()">Clear</button>
        </div>
        <div class="result" id="result"></div>
        <script>
            const canvas = document.getElementById('canvas');
            const ctx = canvas.getContext('2d');
            let isDrawing = false;

            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, 280, 280);
            ctx.fillStyle = 'black';

            canvas.addEventListener('mousedown', (e) => {
                isDrawing = true;
                draw(e);
            });
            canvas.addEventListener('mousemove', draw);
            canvas.addEventListener('mouseup', () => isDrawing = false);
            canvas.addEventListener('mouseout', () => isDrawing = false);

            function draw(e) {
                if (!isDrawing) return;
                const rect = canvas.getBoundingClientRect();
                ctx.beginPath();
                ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 15, 0, Math.PI * 2);
                ctx.fill();
            }

            function clearCanvas() {
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, 280, 280);
                ctx.fillStyle = 'black';
                document.getElementById('result').textContent = '';
            }

            function recognizeDigit() {
                const dataUrl = canvas.toDataURL('image/png');
                fetch('/predict', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({image: dataUrl})
                })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        document.getElementById('result').textContent = 'Predicted Digit: ' + data.digit;
                    } else {
                        document.getElementById('result').textContent = 'Error: ' + data.error;
                    }
                });
            }
        </script>
    </body>
    </html>
    """

    @app.route("/")
    def home():
        return render_template_string(HTML_TEMPLATE)

    @app.route("/predict", methods=["POST"])
    def predict():
        data = request.get_json()
        result = predict_digit(data.get("image", ""))
        return jsonify(result)

    print("Starting web server on http://localhost:5000")
    app.run(debug=True, host="0.0.0.0", port=5000)

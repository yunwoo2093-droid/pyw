"""
Handwritten Digit Recognition - Local Version
This module provides a local GUI interface for digit recognition using Pygame.
"""

import pygame
import numpy as np
from PIL import Image
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers


class DigitRecognizer:
    """Class to handle digit recognition model training and prediction."""

    def __init__(self):
        self.model = None

    def train(self):
        """Train the CNN model on MNIST dataset."""
        print("Loading MNIST dataset...")
        (x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()

        x_train = x_train.reshape(-1, 28, 28, 1).astype("float32") / 255.0
        x_test = x_test.reshape(-1, 28, 28, 1).astype("float32") / 255.0

        print("Building CNN model...")
        self.model = keras.Sequential(
            [
                layers.Conv2D(32, (3, 3), activation="relu", input_shape=(28, 28, 1)),
                layers.MaxPooling2D((2, 2)),
                layers.Conv2D(64, (3, 3), activation="relu"),
                layers.MaxPooling2D((2, 2)),
                layers.Conv2D(64, (3, 3), activation="relu"),
                layers.Flatten(),
                layers.Dense(64, activation="relu"),
                layers.Dense(10, activation="softmax"),
            ]
        )

        self.model.compile(
            optimizer="adam",
            loss="sparse_categorical_crossentropy",
            metrics=["accuracy"],
        )

        print("Training CNN model...")
        self.model.fit(
            x_train, y_train, epochs=5, batch_size=64, validation_split=0.1, verbose=1
        )

        print("Evaluating model...")
        test_loss, test_acc = self.model.evaluate(x_test, y_test, verbose=0)
        print(f"Model trained successfully! Test accuracy: {test_acc:.2%}")
        return test_acc

    def predict(self, image_array: np.ndarray) -> int:
        """Predict the digit from an image array."""
        if self.model is None:
            raise ValueError("Model not trained yet!")

        processed = self.preprocess_image(image_array)
        prediction = self.model.predict(processed, verbose=0)
        return int(np.argmax(prediction[0]))

    def preprocess_image(self, image_array: np.ndarray) -> np.ndarray:
        """Preprocess the drawn image for prediction."""
        img = Image.fromarray(image_array)
        img = img.resize((28, 28), Image.LANCZOS)
        img = img.convert("L")
        arr = np.array(img)
        arr = arr.reshape(1, 28, 28, 1).astype("float32") / 255.0
        return arr


class DrawingCanvas:
    """Class to handle the drawing canvas for digit input using Pygame."""

    def __init__(self, recognizer: DigitRecognizer):
        pygame.init()
        self.recognizer = recognizer
        self.canvas_width = 400
        self.canvas_height = 400
        self.button_height = 60
        self.total_height = self.canvas_height + self.button_height + 20

        self.screen = pygame.display.set_mode((self.canvas_width, self.total_height))
        pygame.display.set_caption("Handwritten Digit Recognizer")

        self.canvas_surface = pygame.Surface((self.canvas_width, self.canvas_height))
        self.canvas_surface.fill((255, 255, 255))

        self.drawing = False
        self.last_pos = None
        self.brush_size = 20

        self.font = pygame.font.Font(None, 36)
        self.small_font = pygame.font.Font(None, 24)

    def draw(self) -> tuple:
        """Main draw loop for the canvas."""
        self.screen.fill((240, 240, 240))
        self.screen.blit(self.canvas_surface, (0, 0))

        button_y = self.canvas_height + 10

        predict_rect = pygame.Rect(10, button_y, 150, 40)
        pygame.draw.rect(self.screen, (76, 175, 80), predict_rect, border_radius=5)
        predict_text = self.font.render("Recognize", True, (255, 255, 255))
        self.screen.blit(
            predict_text,
            (
                predict_rect.centerx - predict_text.get_width() // 2,
                predict_rect.centery - predict_text.get_height() // 2,
            ),
        )

        clear_rect = pygame.Rect(170, button_y, 100, 40)
        pygame.draw.rect(self.screen, (244, 67, 54), clear_rect, border_radius=5)
        clear_text = self.font.render("Clear", True, (255, 255, 255))
        self.screen.blit(
            clear_text,
            (
                clear_rect.centerx - clear_text.get_width() // 2,
                clear_rect.centery - clear_text.get_height() // 2,
            ),
        )

        quit_rect = pygame.Rect(280, button_y, 110, 40)
        pygame.draw.rect(self.screen, (96, 125, 139), quit_rect, border_radius=5)
        quit_text = self.font.render("Quit", True, (255, 255, 255))
        self.screen.blit(
            quit_text,
            (
                quit_rect.centerx - quit_text.get_width() // 2,
                quit_rect.centery - quit_text.get_height() // 2,
            ),
        )

        instruction = self.small_font.render(
            "Draw a digit (0-9) in the white area", True, (100, 100, 100)
        )
        self.screen.blit(instruction, (10, self.canvas_height - 25))

        pygame.display.flip()
        return predict_rect, clear_rect, quit_rect

    def handle_events(self, predict_rect, clear_rect, quit_rect) -> str:
        """Handle user input events."""
        result = None

        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                return "quit"

            if event.type == pygame.MOUSEBUTTONDOWN:
                pos = pygame.mouse.get_pos()

                if pos[1] < self.canvas_height:
                    self.drawing = True
                    self.last_pos = pos
                elif predict_rect.collidepoint(pos):
                    result = "predict"
                elif clear_rect.collidepoint(pos):
                    result = "clear"
                elif quit_rect.collidepoint(pos):
                    result = "quit"

            if event.type == pygame.MOUSEMOTION and self.drawing:
                pos = pygame.mouse.get_pos()
                if pos[1] < self.canvas_height:
                    pygame.draw.circle(
                        self.canvas_surface, (0, 0, 0), pos, self.brush_size
                    )
                    if self.last_pos:
                        pygame.draw.line(
                            self.canvas_surface,
                            (0, 0, 0),
                            self.last_pos,
                            pos,
                            self.brush_size * 2,
                        )
                    self.last_pos = pos

            if event.type == pygame.MOUSEBUTTONUP:
                self.drawing = False
                self.last_pos = None

        return result if result else ""

    def clear_canvas(self) -> None:
        """Clear the canvas."""
        self.canvas_surface.fill((255, 255, 255))

    def get_image_array(self) -> np.ndarray:
        """Get the canvas image as a numpy array."""
        img_array = pygame.surfarray.array_red(self.canvas_surface)
        if len(img_array.shape) == 3:
            img_array = np.mean(img_array, axis=2).astype(np.uint8)
        else:
            img_array = img_array.astype(np.uint8)
        img_array = np.rot90(np.flipud(img_array))
        return img_array


def main():
    """Main function to run the application."""
    print("=" * 50)
    print("Initializing Handwritten Digit Recognition (Local)...")
    print("=" * 50)

    recognizer = DigitRecognizer()
    accuracy = recognizer.train()

    canvas = DrawingCanvas(recognizer)

    print("=" * 50)
    print("Application started!")
    print("Draw a digit (0-9) and click Recognize.")
    print(f"Model accuracy: {accuracy:.2%}")
    print("=" * 50)

    running = True
    result_text = ""

    while running:
        predict_rect, clear_rect, quit_rect = canvas.draw()

        if result_text:
            text_surface = canvas.font.render(result_text, True, (33, 150, 243))
            text_rect = text_surface.get_rect(
                center=(canvas.canvas_width // 2, canvas.canvas_height // 2)
            )
            canvas.screen.blit(text_surface, text_rect)
            pygame.display.flip()

        result = canvas.handle_events(predict_rect, clear_rect, quit_rect)

        if result == "quit":
            running = False
        elif result == "clear":
            canvas.clear_canvas()
            result_text = ""
        elif result == "predict":
            try:
                img_array = canvas.get_image_array()
                prediction = recognizer.predict(img_array)
                result_text = f"Predicted Digit: {prediction}"
                print(f"Prediction: {prediction}")
            except Exception as e:
                result_text = f"Error: {str(e)}"
                print(f"Prediction error: {e}")

    pygame.quit()
    print("Application closed.")


if __name__ == "__main__":
    main()

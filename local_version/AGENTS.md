# AGENTS.md - Local Version Development Guidelines

## Project Overview

This is the **local version** of the handwritten digit recognition application. It provides a desktop GUI using Pygame.

---

## Build / Lint / Test Commands

### Running the Project
```bash
# Run with local version venv
local_version/venv/bin/python app.py

# Or activate and run
cd local_version
source venv/bin/activate
python app.py
```

### Virtual Environment
This project uses UV for virtual environment management:
```bash
# Create virtual environment
cd local_version
uv venv venv

# Install dependencies
uv pip install tensorflow pygame pillow numpy

# Run with specific venv
local_version/venv/bin/python app.py
```

### Running Tests
This project currently has no formal test suite.

### Linting and Type Checking
```bash
# Run ruff linter
ruff check .

# Run mypy type checker
mypy .
```

---

## Code Style Guidelines

### General Principles
- Follow [PEP 8](https://peps.python.org/pep-0008/) style guide
- Use 4 spaces for indentation (not tabs)
- Maximum line length: 88 characters
- Use descriptive names that convey intent

### Imports
Order imports alphabetically within each group:
```python
# Standard library imports first

# Third-party imports second
import numpy as np
from PIL import Image
import pygame
from tensorflow import keras
from tensorflow.keras import layers

# Local application imports last
```

### Type Hints
Always use type hints for function signatures and variable annotations:
```python
def predict(self, image_array: np.ndarray) -> int:
    """Predict the digit from an image array."""
    ...

def preprocess_image(self, image_array: np.ndarray) -> np.ndarray:
    """Preprocess the drawn image for prediction."""
    ...
```

### Naming Conventions
| Element | Convention | Example |
|---------|------------|---------|
| Variables | snake_case | `image_array` |
| Functions | snake_case | `predict_digit()` |
| Classes | PascalCase | `DigitRecognizer` |
| Constants | UPPER_SNAKE_CASE | `MAX_SIZE` |

### Error Handling
- Use specific exception types
- Include meaningful error messages
- Handle pygame events properly

```python
try:
    img_array = canvas.get_image_array()
    prediction = recognizer.predict(img_array)
    result_text = f"Predicted Digit: {prediction}"
except Exception as e:
    result_text = f"Error: {str(e)}"
```

---

## Project Structure

```
local_version/
├── app.py           # Main Pygame application
└── venv/            # Virtual environment (created by UV)
```

---

## Application Features

- **Drawing Canvas**: 400x400 white canvas for drawing digits
- **Brush Size**: 20px radius for smooth drawing
- **Buttons**:
  - "Recognize": Predict the drawn digit
  - "Clear": Clear the canvas
  - "Quit": Exit the application

### Controls
- **Mouse drag**: Draw on canvas
- **Click buttons**: Perform actions

---

## Model Details

- **Architecture**: CNN (Convolutional Neural Network)
- **Training Data**: MNIST dataset
- **Input Size**: 28x28 grayscale images
- **Expected Accuracy**: ~99%

### CNN Architecture
```
Conv2D(32, 3x3, relu) -> MaxPool(2x2)
Conv2D(64, 3x3, relu) -> MaxPool(2x2)
Conv2D(64, 3x3, relu) -> Flatten -> Dense(64, relu) -> Dense(10, softmax)
```

---

## Dependencies

- `pygame` - GUI framework
- `tensorflow` - Machine learning (CNN model)
- `numpy` - Numerical computing
- `pillow` - Image processing

---

## Working With This Codebase

1. **Read before editing**: Understand existing code structure first
2. **Test locally**: Run the app and draw digits to test
3. **Pygame events**: Handle all relevant pygame events properly
4. **Type check**: Run mypy to catch type errors
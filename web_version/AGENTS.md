# AGENTS.md - Web Version Development Guidelines

## Project Overview

This is the **web version** of the handwritten digit recognition application. It provides a browser-based interface using Flask.

---

## Build / Lint / Test Commands

### Running the Project
```bash
# Run with web version venv
web_version/venv/bin/python app.py

# Or activate and run
cd web_version
source venv/bin/activate
python app.py
```

The application will be available at: http://localhost:5000

### Virtual Environment
This project uses UV for virtual environment management:
```bash
# Create virtual environment
cd web_version
uv venv venv

# Install dependencies
uv pip install flask tensorflow pillow numpy

# Run with specific venv
web_version/venv/bin/python app.py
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
import base64
import io

# Third-party imports second
import numpy as np
from PIL import Image
from flask import Flask, request, jsonify

# Local application imports last
from .model import DigitRecognizer
```

### Type Hints
Always use type hints for function signatures and variable annotations:
```python
def predict(image_data: str) -> dict:
    """Predict digit from base64 encoded image data."""
    ...

def preprocess_image(image_data: str) -> np.ndarray:
    """Preprocess the drawn image for prediction."""
    ...
```

### Naming Conventions
| Element | Convention | Example |
|---------|------------|---------|
| Variables | snake_case | `image_data` |
| Functions | snake_case | `predict_digit()` |
| Classes | PascalCase | `DigitRecognizer` |
| Constants | UPPER_SNAKE_CASE | `MAX_SIZE` |

### Error Handling
- Use specific exception types
- Include meaningful error messages
- Return JSON error responses for API endpoints

```python
try:
    prediction = recognizer.predict(image_data)
    return {"success": True, "digit": prediction}
except Exception as e:
    return {"success": False, "error": str(e)}
```

---

## Project Structure

```
web_version/
├── app.py           # Main Flask application
└── venv/            # Virtual environment (created by UV)
```

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Home page with drawing canvas |
| `/predict` | POST | Predict digit from image |

### Predict Request Example
```json
{
    "image": "data:image/png;base64,..."
}
```

### Predict Response Example
```json
{
    "success": true,
    "digit": 5
}
```

---

## Dependencies

- `flask` - Web framework
- `tensorflow` - Machine learning (CNN model)
- `numpy` - Numerical computing
- `pillow` - Image processing

---

## Working With This Codebase

1. **Read before editing**: Understand existing code structure first
2. **Test locally**: Run the app and test in browser
3. **API design**: Keep RESTful principles for endpoints
4. **Type check**: Run mypy to catch type errors
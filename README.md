# 🌍 Language Translator

A lightweight, modern web-based Language Translator application built using a **Flask** backend and a responsive **HTML/CSS/JavaScript** frontend. It leverages the public [MyMemory Translation API](https://mymemory.translated.net/) to translate text between multiple languages.

## 🚀 Features

- **Multi-language Support:** Translate text between English, Arabic, French, German, and Spanish.
- **Copy to Clipboard:** Copy the translated text with a single click.
- **Responsive Design:** Clean, modern interface optimized for desktop and mobile screens.
- **Flask Backend:** A lightweight Python server managing API requests and serving templates.
- **No API Key Required:** Uses MyMemory's free translation query endpoint.

## 🛠️ Technologies Used

- **Backend:** Python (Flask, Requests)
- **Frontend:** HTML5, CSS3 (Vanilla CSS), JavaScript (Vanilla ES6)
- **APIs:** MyMemory Translation API

## 🔄 Workflow

The translation process flows through the following steps:

1. **User Input:** The user enters text in the source text area and selects the source and target languages on the web UI.
2. **Translation Request:** Clicking the **Translate** button triggers a frontend JavaScript function that sends an asynchronous `POST` request to the `/translate` route of the Flask backend with a JSON payload (`text`, `source`, `target`).
3. **Backend API Request:** The Flask backend (`app.py`) parses the request parameters and forwards them as a `GET` request to the MyMemory Translation API.
4. **Response Processing:** The MyMemory Translation API returns the translated text. The Flask backend processes the API response, extracts the translation, and returns it to the client as JSON.
5. **Display & Utility:** The frontend JS renders the translated text into the read-only output text area. The user can then click the **Copy Translation** button to save it directly to their clipboard.

## 📁 Project Structure

```
Translator/
├── app.py               # Flask application backend
├── static/
│   ├── script.js        # Frontend translation & UI logic
│   └── style.css        # CSS styling sheet
├── templates/
│   └── index.html       # Single-page translation interface
├── .env                 # Environment configuration (optional/empty)
└── README.md            # Project documentation (this file)
```

## 🛠️ Prerequisites

Ensure you have Python 3.8+ installed on your system.

## 💻 Setup & Installation

1. **Clone or Open the Project Directory:**
   ```bash
   cd Translator
   ```

2. **Set up a Virtual Environment (Recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the Virtual Environment:**
   - **Windows (PowerShell):**
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **Windows (CMD):**
     ```cmd
     .\venv\Scripts\activate.bat
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install Dependencies:**
   Install Flask and requests:
   ```bash
   pip install flask requests
   ```

## ⚙️ Running the Application

1. Start the Flask server:
   ```bash
   python app.py
   ```

2. Open your web browser and navigate to:
   ```
   http://127.0.0.1:5000/
   ```

## 🌐 API Reference

The translation uses the **MyMemory API**:
- **Endpoint:** `https://api.mymemory.translated.net/get`
- **Method:** `GET`
- **Query Parameters:**
  - `q`: Text to be translated.
  - `langpair`: Language pair in format `source_lang|target_lang` (e.g., `en|es`).

> [!NOTE]
> Uses the free public endpoint provided by the MyMemory Translation API. No API key is required for basic usage.

The Flask backend wraps this at:
- **Endpoint:** `/translate`
- **Method:** `POST`
- **Payload:**
  ```json
  {
    "text": "Hello, world",
    "source": "en",
    "target": "es"
  }
  ```
- **Response:**
  ```json
  {
    "translated": "Hola, mundo"
  }
  ```

## 🔮 Future Improvements

- **Auto-Detect Language:** Integrate automatic source language detection.
- **Dynamic Language List:** Fetch available translation languages dynamically from the API instead of hardcoding.
- **Translation History:** Save recent translations locally in the browser's `localStorage` for offline reference.
- **Character Counter:** Display a character limit counter for inputs.
- **Dark/Light Mode Theme:** Implement a toggle to switch between dark and light aesthetics.

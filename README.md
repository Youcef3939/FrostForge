# ❄️ FrostForge

FrostForge is a winter-themed AI World Generator for the SICCA FROSTBYTE game jam

## getting started

### prerequisites

- **Python 3.10+** (with CUDA support recommended for WorldGen)
- **Node.js 18+**
- **WorldGen dependencies** (PyTorch, 3D libraries) installed in your Python environment.

### backend setup

the backend handles the AI generation and prompt enhancement

1.  navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  **run the server**:
    required: double-click `run_backend.bat` OR run:
    ```bash
    python -m uvicorn main:app --reload
    ```
    (using `python -m` ensures it works even if uvicorn isn't in your PATH)
    
    the API will be available at `http://localhost:8000`.

### frontend setup

the frontend provides the winter-themed UI.

1.  navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  install dependencies:
    ```bash
    npm install
    ```
3.  **run the UI**:
    double-click `run_frontend.bat` OR run:
    ```bash
    npm run dev
    ```
    open `http://localhost:5173` in your browser.

## features implementation details

-   **prompt input**: located in `frontend/src/components/PromptBar.jsx`. handles "Invisible Prompt Enhancement" by sending raw text to the backend.
-   **style selector**: injects specific visual keywords (Realistic, Low-poly, etc.) via the backend `PromptEngine`.
-   **3D viewer**: uses `React Three Fiber` in `frontend/src/components/Viewer3D.jsx` to render generated GLB files with day/night toggles.
-   **backend logic**: `backend/main.py` orchestrates the flow, using `prompt_engine.py` for text optimization and `services.py` to wrap the `WorldGen` library safely.
-   **exports**: generated models are saved to `backend/static/models` and served statically.

## theme

the project uses a custom "Frostbyte" Tailwind theme defined in `frontend/tailwind.config.js`, featuring:
-   `frost-*` color palette.
-   custom animations (`snow`, `float`, `pulse-slow`).
-   Glassmorphism components.

## ⚠️ notes

-   **WorldGen**: This project assumes the `WorldGen` directory is present at `../WorldGen` relative to `backend`.
-   **dependencies**: if you see "Vite" errors about missing imports, run `npm install` again in the frontend folder.

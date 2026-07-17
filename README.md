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

## diagram

```mermaid
flowchart TD

subgraph group_frontend["React Client"]
  node_browser(("Browser User"))
  node_client_entry["React Bootstrap<br/>React entry<br/>[main.jsx]"]
  node_app["Generation UI<br/>React coordinator<br/>[App.jsx]"]
  node_prompt_bar["Prompt Input<br/>React component<br/>[PromptBar.jsx]"]
  node_settings["Style Controls<br/>React component<br/>[SettingsPanel.jsx]"]
  node_viewer["GLB Viewer<br/>React Three Fiber<br/>[Viewer3D.jsx]"]
  node_vite["Vite Dev Server<br/>frontend runtime<br/>[vite.config.js]"]
end

subgraph group_backend["Python API"]
  node_api{{"Generation API<br/>FastAPI/Uvicorn<br/>[main.py]"}}
  node_prompt_engine["Prompt Enrichment<br/>prompt processor<br/>[prompt_engine.py]"]
  node_worldgen_adapter["WorldGen Adapter<br/>generation service<br/>[services.py]"]
  node_model_store[("Generated GLBs<br/>static artifacts")]
end

subgraph group_worldgen["Local WorldGen"]
  node_worldgen["World Generator<br/>local 3D generation stack"]
end

node_browser -->|"opens client"| node_vite
node_vite -->|"serves"| node_client_entry
node_client_entry -->|"mounts"| node_app
node_app -->|"collects prompt"| node_prompt_bar
node_app -->|"collects style"| node_settings
node_app -->|"raw prompt + style"| node_api
node_api -->|"enriches request"| node_prompt_engine
node_prompt_engine -->|"WorldGen-ready prompt"| node_worldgen_adapter
node_api -->|"orchestrates"| node_worldgen_adapter
node_worldgen_adapter -->|"invokes"| node_worldgen
node_worldgen_adapter -->|"writes GLB"| node_model_store
node_api -->|"serves static URL"| node_model_store
node_api -->|"returns model URL"| node_app
node_app -->|"passes model URL"| node_viewer
node_viewer -->|"loads GLB"| node_model_store

click node_client_entry "https://github.com/youcef3939/frostforge/blob/main/frontend/src/main.jsx"
click node_app "https://github.com/youcef3939/frostforge/blob/main/frontend/src/App.jsx"
click node_prompt_bar "https://github.com/youcef3939/frostforge/blob/main/frontend/src/components/PromptBar.jsx"
click node_settings "https://github.com/youcef3939/frostforge/blob/main/frontend/src/components/SettingsPanel.jsx"
click node_viewer "https://github.com/youcef3939/frostforge/blob/main/frontend/src/components/Viewer3D.jsx"
click node_vite "https://github.com/youcef3939/frostforge/blob/main/frontend/vite.config.js"
click node_api "https://github.com/youcef3939/frostforge/blob/main/backend/main.py"
click node_prompt_engine "https://github.com/youcef3939/frostforge/blob/main/backend/prompt_engine.py"
click node_worldgen_adapter "https://github.com/youcef3939/frostforge/blob/main/backend/services.py"
click node_worldgen "https://github.com/youcef3939/frostforge/tree/main/WorldGen"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_browser,node_client_entry,node_app,node_prompt_bar,node_settings,node_viewer,node_vite toneBlue
class node_api,node_prompt_engine,node_worldgen_adapter,node_model_store toneAmber
class node_worldgen toneMint
```


## ⚠️ notes

-   **WorldGen**: This project assumes the `WorldGen` directory is present at `../WorldGen` relative to `backend`.
-   **dependencies**: if you see "Vite" errors about missing imports, run `npm install` again in the frontend folder.

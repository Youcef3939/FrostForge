from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import asyncio
from contextlib import asynccontextmanager
from services import world_gen_service
from prompt_engine import PromptEngine
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("FrostForge")

# Pydantic models for request/response
class GenerateRequest(BaseModel):
    prompt: str
    style: str = "Realistic"
    sensitivity: str = "Balanced" # Maps to Quality
    resolution: int = 1024

class GenerateResponse(BaseModel):
    original_prompt: str
    enhanced_prompt: str
    glb_url: str
    obj_url: str
    status: str

# Lifespan context to load model on startup
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("❄️ FrostForge Backend Starting...")
    try:
        # NOTE: We intentionally do *not* initialize the heavy WorldGen model at startup.
        # Loading the model is expensive and can make the server startup very slow.
        # Provide a /preload endpoint to warm up the model in background if desired.
        logger.info("WorldGen will be lazy-initialized on first request or via /preload")
    except Exception as e:
        logger.error(f"Failed to initialize WorldGen: {e}")
    yield
    # Shutdown
    logger.info("❄️ FrostForge Backend Shutting Down...")

app = FastAPI(title="FrostForge API", lifespan=lifespan)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for dev, restrict in prod if needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve generated static files
app.mount("/static", StaticFiles(directory="static"), name="static")

prompt_engine = PromptEngine()
generation_lock = asyncio.Lock()

@app.get("/")
def read_root():
    return {"message": "Welcome to FrostForge API ❄️"}

@app.post("/generate", response_model=GenerateResponse)
async def generate_world(request: GenerateRequest):
    """
    Handles the world generation workflow:
    1. Optimize & Enhance Prompt (Invisible Layer)
    2. Call WorldGen Service (Thread-safe/GPU-safe)
    3. Return URLs
    """
    logger.info(f"Received generation request: {request.prompt} [{request.style}]")
    
    # 1. Prompt Processing
    enhanced_prompt = prompt_engine.enhance_prompt(request.prompt, request.style)
    logger.info(f"Enhanced prompt: {enhanced_prompt}")

    # 2. Generation (Protected with Lock for GPU safety)
    if generation_lock.locked():
        # Optional: Fail fast if busy, or just wait. 
        # For a demo, waiting is better but we should warn user.
        logger.info("GPU is busy, queuing request...")

    # If the model isn't initialized yet, return a helpful status to the client.
    # If the model isn't initialized yet, we will lazy-load it inside world_gen_service.generate()
    # So we do NOT raise 503 here anymore.
    if not world_gen_service.generator:
        logger.info("Model not initialized. It will be loaded synchronously on this request.")


    async with generation_lock:
        try:
            # Run blocking generation in a separate thread to not block event loop
            # although standard def in FastAPI is threaded, explicit safe handling is good.
            # but world_gen_service.generate is synchronous.
            result = await asyncio.to_thread(
                world_gen_service.generate,
                prompt=enhanced_prompt,
                resolution=request.resolution,
                quality=request.sensitivity
            )
            
            return GenerateResponse(
                original_prompt=request.prompt,
                enhanced_prompt=enhanced_prompt,
                glb_url=result["glb_url"],
                obj_url=result["obj_url"],
                status="completed"
            )

        except Exception as e:
            logger.error(f"Generation failed: {e}")
            raise HTTPException(status_code=500, detail=str(e))


    @app.get("/health")
    def health():
        """Simple readiness endpoint to verify model initialization state."""
        return {"ready": bool(world_gen_service.generator)}


    @app.post("/preload")
    async def preload():
        """Trigger a background model load without blocking the request.
        Returns 202 if background initialization starts, 200 if already initialized, or 500 on error.
        """
        if world_gen_service.generator:
            return {"status": "already initialized"}
        # Start background initialization
        from services import initialize_in_background
        started = initialize_in_background()
        if started:
            return {"status": "initialization started"}
        else:
            raise HTTPException(status_code=500, detail="Could not start background initialization")

if __name__ == "__main__":
    import uvicorn
    # Run slightly differently for debugging vs prod, but this is fine for local
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

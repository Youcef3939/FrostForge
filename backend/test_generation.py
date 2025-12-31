import sys
import os
from pathlib import Path
import logging

# Configure logging to see everything
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger("TestGen")

# Add WorldGen to path just like services.py does
PROJECT_ROOT = Path(os.getcwd())
sys.path.append(str(PROJECT_ROOT.parent / "WorldGen" / "src"))

# Set env var for OpenMP (just in case)
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

print(f"DEBUG: sys.path: {sys.path}")
try:
    import worldgen
    print(f"DEBUG: worldgen location: {worldgen.__file__}")
    import worldgen.pano_gen
    print(f"DEBUG: pano_gen location: {worldgen.pano_gen.__file__}")
except Exception as e:
    print(f"DEBUG: Pre-import check failed: {e}")

print("Importing services...")
try:
    from services import world_gen_service
    print("Services imported.")
    
    print("Initializing generator...")
    world_gen_service.initialize()
    
    if not world_gen_service.generator:
        print("FAILED to initialize generator (it is None).")
        sys.exit(1)
        
    print("Generator initialized. Starting generation...")
    # Run a small generation
    result = world_gen_service.generate("A snowy castle", resolution=512, quality="Draft") # Lower res for speed
    print("Generation successful!")
    print(result)

except Exception as e:
    print("CRASHED during test execution:")
    import traceback
    traceback.print_exc()

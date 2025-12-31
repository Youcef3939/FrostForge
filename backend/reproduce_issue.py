import sys
import os
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"
from pathlib import Path
import traceback
import torch

# Add WorldGen to sys.path
PROJECT_ROOT = Path(os.getcwd())
WORLDGEN_PATH = PROJECT_ROOT.parent / "WorldGen" / "src"
sys.path.append(str(WORLDGEN_PATH))
print(f"Added {WORLDGEN_PATH} to sys.path")

# Force matplotlib backend to avoid GUI conflicts
import matplotlib
matplotlib.use('Agg')
print("Set matplotlib to Agg")

try:
    print("Attempting to import worldgen submodules...")
    # Add src to path if not already (it is)
    
    # Try splat_utils (we patched this)
    print("Importing splat_utils...")
    from worldgen.utils import splat_utils
    print("splat_utils OK")

    print("Importing general_utils...")
    from worldgen.utils import general_utils
    print("general_utils OK")

    print("Importing unik3d explicitly...")
    import unik3d
    from unik3d.models import UniK3D
    print("unik3d explicit OK")

    print("Importing pano_depth...")
    from worldgen import pano_depth
    print("pano_depth OK")

    print("Importing pano_seg...")
    from worldgen import pano_seg
    print("pano_seg OK")

    print("Importing pano_gen...")
    from worldgen import pano_gen
    print("pano_gen OK")

    print("Importing pano_inpaint...")
    from worldgen import pano_inpaint
    print("pano_inpaint OK")

    print("Importing worldgen main class...")
    from worldgen import WorldGen
    print("Successfully imported WorldGen.")


except Exception:
    traceback.print_exc()

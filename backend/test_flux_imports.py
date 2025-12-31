import sys
import torch
print("Torch OK")
try:
    from transformers import (
        CLIPImageProcessor,
        CLIPTextModel,
        CLIPTokenizer,
        CLIPVisionModelWithProjection,
        T5EncoderModel,
        T5TokenizerFast,
    )
    print("Transformers OK")
except Exception as e:
    print(f"Transformers FAIL: {e}")

try:
    from diffusers.image_processor import PipelineImageInput, VaeImageProcessor
    from diffusers.loaders import FluxIPAdapterMixin, FluxLoraLoaderMixin, FromSingleFileMixin, TextualInversionLoaderMixin
    from diffusers.models.autoencoders import AutoencoderKL
    from diffusers.models.transformers import FluxTransformer2DModel
    from diffusers.schedulers import FlowMatchEulerDiscreteScheduler
    from diffusers import DiffusionPipeline
    from diffusers.pipelines.flux import FluxPipelineOutput
    print("Diffusers OK")
except Exception as e:
    print(f"Diffusers FAIL: {e}")

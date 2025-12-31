import re
import random

class PromptEngine:
    def __init__(self):
        self.winter_modifiers = [
            "snow-covered", "frozen", "icy", "frosty", "winter wonderland",
            "glacier", "cold", "arctic", "tundra", "snowfall", "blizzard"
        ]
        
        self.styles = {
            "Realistic": "highly detailed, photorealistic, 8k, cinematic lighting, unreal engine 5 render, global illumination",
            "Low-poly": "low poly, minimal details, flat shading, isometric, video game asset, playstation 1 style",
            "Stylized": "stylized, cartoon, hand-painted textures, vibrant colors, fortnite style, blizzard style",
            "Anime": "anime style, studio ghibli, cel shaded, vibrant, makoto shinkai",
            "Pixel Art": "pixel art, 16-bit, retro, voxel, blocky"
        }

    def clean_prompt(self, prompt: str) -> str:
        prompt = re.sub(r'\s+', ' ', prompt).strip()
        
        words = prompt.split()
        seen = set()
        clean_words = []
        for w in words:
            w_lower = w.lower()
            if w_lower not in seen or w_lower in ["a", "the", "and", "of", "with"]: 
                seen.add(w_lower)
                clean_words.append(w)
        
        cleaned = " ".join(clean_words)
        
        # Cap length if too extreme (WorldGen might have limits)
        if len(cleaned) > 300:
            cleaned = cleaned[:300] + "..."
            
        return cleaned

    def enhance_prompt(self, base_prompt: str, style: str = "Realistic") -> str:
        """
        Expands vague prompts into rich, descriptive prompts.
        Injects style and winter themes if missing.
        """
        prompt = self.clean_prompt(base_prompt)
        
        # 1. Ensure Winter Theme
        has_winter = any(w in prompt.lower() for w in self.winter_modifiers)
        if not has_winter:
            winter_addition = random.choice([
                "in a snowy winter landscape",
                "covered in fresh snow",
                "during a gentle snowfall",
                "in a frozen tundra",
                "with icy details"
            ])
            prompt += f", {winter_addition}"

        # 2. Expand Description (The "Invisible Enhancement")
        # If the prompt is very short, add generic richness
        if len(prompt.split()) < 10:
             descriptors = [
                "highly detailed",
                "atmospheric",
                "intricate textures",
                "soft lighting",
                "volumetric fog"
            ]
             prompt += ", " + ", ".join(random.sample(descriptors, 2))

        # 3. Inject Style
        style_prompt = self.styles.get(style, self.styles["Realistic"])
        
        full_prompt = f"{prompt}, {style_prompt}"
        
        return full_prompt

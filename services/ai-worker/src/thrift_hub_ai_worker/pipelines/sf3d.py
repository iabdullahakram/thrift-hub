"""Isolated free Hugging Face adapter (no database credentials)."""
import os
import resource
import shutil
import sys
from pathlib import Path

def main():
    from gradio_client import Client, handle_file
    from PIL import Image
    source, output = map(Path, sys.argv[1:3])
    Image.MAX_IMAGE_PIXELS = 16_000_000
    with Image.open(source) as image:
        if image.width * image.height > 16_000_000:
            raise ValueError("Source dimensions exceed limit")
        image.thumbnail((1024, 1024))
        # Re-encode to remove EXIF and other metadata (including location).
        clean = source.with_name("clean.png")
        image.convert("RGBA").save(clean, format="PNG")
    resource.setrlimit(resource.RLIMIT_FSIZE, (10 * 1024 * 1024, 10 * 1024 * 1024))
    client = Client("stabilityai/stable-fast-3d", token=os.environ["HF_TOKEN"], download_files=str(output.parent), verbose=False, max_workers=1, analytics_enabled=False)
    result = client.predict(input_image=handle_file(str(clean)), foreground_ratio=0.85,
                            remesh_option="None", vertex_count=-1, texture_size=1024, api_name="/run_button")
    files = result if isinstance(result, (tuple,list)) else [result]
    models = [Path(v) for v in files if isinstance(v,str) and v.lower().endswith(".glb")]
    if len(models) != 1 or models[0].stat().st_size > 5*1024*1024:
        raise ValueError("No bounded GLB returned")
    shutil.copyfile(models[0], output)

if __name__ == "__main__":
    main()

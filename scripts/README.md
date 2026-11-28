# Asset scripts

Not part of the site build. Run them by hand when the source photos change.

## build_mockups.py

Turns InkLook production photos into blanks for the Mock-up Studio: removes
the client print with LaMa (an AI inpainting model), crops, and writes
`public/mockups/<id>.webp`, `<id>-shade.webp` and `mockups.json`.

```
pip install numpy pillow scipy onnxruntime
# model: https://huggingface.co/Carve/LaMa-ONNX (lama_fp32.onnx)
python scripts/build_mockups.py <photos-dir> public/mockups <debug-dir> <lama_fp32.onnx> [id,id]
cp public/mockups/mockups.json src/studio/manifest.json
```

Each product's crop, logo boxes and print area are percentages of the source
photo, set in the `P` list at the top.

## build_work_photos.py

Crops (drops phone watermarks and faces) and exports the portfolio photos to
`public/work/`.

```
python scripts/build_work_photos.py <photos-dir> public/work
```

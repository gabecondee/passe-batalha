"""Run with Python + Pillow to regenerate WebP assets from preserved originals."""
import argparse
import hashlib
import json
import re
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--report", type=Path, help="Optional output path for the JSON report")
args = parser.parse_args()

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "src/assets"
PUBLIC = ROOT / "public"
SOURCE_EXTENSIONS = (".png", ".jpg", ".jpeg")
source_files = list((ROOT / "src").rglob("*.tsx")) + list((ROOT / "src").rglob("*.ts"))
replacements = {}
report = []


def encode(source, limit):
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image)
        image.thumbnail((limit, limit), Image.Resampling.LANCZOS)
        image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
        output = BytesIO()
        image.save(output, "WEBP", quality=84, method=6)
        data = output.getvalue()
        report.append({"source": source.relative_to(ROOT).as_posix(),
                       "before": source.stat().st_size, "after": len(data),
                       "width": image.width, "height": image.height})
        return data


def find_original(asset):
    if asset.suffix in SOURCE_EXTENSIONS:
        return ASSETS / asset
    if asset.suffix != ".webp":
        return None

    base = PUBLIC / "images/bosses" if asset.name.startswith("boss-") else ASSETS / "originals"
    return next((base / asset.with_suffix(ext) for ext in SOURCE_EXTENSIONS
                 if (base / asset.with_suffix(ext)).is_file()), None)


# Keep the derivative beside the import; originals live in their canonical directories.
for file in source_files:
    content = file.read_text(encoding="utf-8")
    for binding, asset in re.findall(r"import\s+(\w+)\s+from\s+['\"]@/assets/([^'\"]+)['\"]", content):
        if len(re.findall(r"\b" + re.escape(binding) + r"\b", content)) < 2:
            continue
        relative = Path(asset)
        original = find_original(relative)
        if original is None or original.stat().st_size < 25000:
            continue
        replacements[relative] = original

for asset, original in replacements.items():
    limit = 256 if asset.parent.name == "muscles" else 1024
    data = encode(original, limit)
    if len(data) >= original.stat().st_size:
        continue
    derivative = asset.with_suffix(".webp")
    (ASSETS / derivative).write_bytes(data)
    if asset == derivative:
        continue
    for file in source_files:
        content = file.read_text(encoding="utf-8")
        updated = content.replace(f"@/assets/{asset.as_posix()}'", f"@/assets/{derivative.as_posix()}'")
        updated = updated.replace(f'@/assets/{asset.as_posix()}"', f'@/assets/{derivative.as_posix()}"')
        if updated != content:
            file.write_text(updated, encoding="utf-8", newline="\n")

# Preserve old public URLs for existing clients and records, and map them to
# immutable, content-versioned URLs in the current app without database edits.
manifest = {}
paths = [PUBLIC / "mochila.png"] + sorted((PUBLIC / "images").rglob("*"))
target = PUBLIC / "images/optimized"
target.mkdir(parents=True, exist_ok=True)
for path in paths:
    if path.suffix.lower() not in SOURCE_EXTENSIONS:
        continue
    data = encode(path, 768)
    name = f"{path.stem}-{hashlib.sha256(data).hexdigest()[:12]}.webp"
    (target / name).write_bytes(data)
    manifest["/" + path.relative_to(PUBLIC).as_posix()] = "/images/optimized/" + name
(ROOT / "src/lib/localImageManifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
if args.report is not None:
    args.report.write_text(json.dumps(report, indent=2), encoding="utf-8")
before, after = sum(r["before"] for r in report), sum(r["after"] for r in report)
print(f"{len(report)} images: {before:,} -> {after:,} bytes ({100 * (1 - after / before):.1f}% smaller)")

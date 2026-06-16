#!/usr/bin/env python3
"""Generate Niyyah app icon with Arabic calligraphy."""
import subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Arabic calligraphy text
TEXT = "نية"
FONT_PATH = "/usr/share/fonts/droid-arabic-kufi/DroidKufi-Bold.ttf"

# Sizes
ICON_SIZE = 1024  # High-res base for all conversions
ANDROID_SIZES = {
    'mdpi': 48, 'hdpi': 72, 'xhdpi': 96,
    'xxhdpi': 144, 'xxxhdpi': 192,
}
ADAPTIVE_SIZE = 648  # 108dp * 6

# Colors
BG_PRIMARY = "#0D9488"
BG_DARK = "#0B7A70"
GOLD = "#F59E0B"
GOLD_DARK = "#D97706"
WHITE = "#FFFFFF"

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def create_gradient(draw, size, color1, color2):
    """Create vertical gradient."""
    c1 = hex_to_rgb(color1)
    c2 = hex_to_rgb(color2)
    for y in range(size):
        r = int(c1[0] + (c2[0] - c1[0]) * y / size)
        g = int(c1[1] + (c2[1] - c1[1]) * y / size)
        b = int(c1[2] + (c2[2] - c1[2]) * y / size)
        draw.line([(0, y), (size, y)], fill=(r, g, b))

def create_icon(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    cx = cy = size // 2
    r = size // 2 - 2  # Slight margin

    # 1. Background circle with gradient
    bg = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    bg_draw = ImageDraw.Draw(bg)
    create_gradient(bg_draw, size, BG_DARK, BG_PRIMARY)
    # Crop to circle
    mask = Image.new('L', (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.ellipse([2, 2, size-2, size-2], fill=255)
    bg = Image.composite(bg, Image.new('RGBA', (size, size), (0,0,0,0)), mask)
    img.paste(bg, (0,0), bg)

    # 2. Shadow
    shadow = Image.new('RGBA', (size, size), (0,0,0,0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.ellipse([4, 6, size-4, size-2], fill=(0,0,0,40))
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=size//50))
    img = Image.alpha_composite(img, shadow)

    # 3. Outer ring decoration
    ring_r = int(r * 0.92)
    draw.ellipse([cx-ring_r, cy-ring_r, cx+ring_r, cy+ring_r],
                 outline=(*hex_to_rgb(WHITE), 30), width=max(2, size//150))

    # 4. Inner ring
    inner_r = int(r * 0.70)
    draw.ellipse([cx-inner_r, cy-inner_r, cx+inner_r, cy+inner_r],
                 outline=(*hex_to_rgb(WHITE), 15), width=max(1, size//200))

    # 5. Decorative dots at corners
    dot_positions = [
        (cx, int(cy - r * 0.88)),
        (cx, int(cy + r * 0.88)),
        (int(cx - r * 0.88), cy),
        (int(cx + r * 0.88), cy),
    ]
    dot_r = max(2, size//60)
    for px, py in dot_positions:
        draw.ellipse([px-dot_r, py-dot_r, px+dot_r, py+dot_r],
                     fill=(*hex_to_rgb(WHITE), 40))

    # 6. Arabic calligraphy
    font_size = int(size * 0.45)
    try:
        font = ImageFont.truetype(FONT_PATH, font_size)
    except:
        font = ImageFont.load_default()

    # Get text bounding box
    bbox = draw.textbbox((0, 0), TEXT, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = cx - tw // 2
    ty = cy - th // 2 - int(size * 0.05)

    # Draw text shadow
    draw.text((tx+2, ty+3), TEXT, fill=(*hex_to_rgb(GOLD_DARK), 60), font=font)
    # Draw text
    draw.text((tx, ty), TEXT, fill=hex_to_rgb(GOLD), font=font)
    # Draw text highlight
    draw.text((tx, ty-1), TEXT, fill=(*hex_to_rgb(WHITE), 60), font=font)

    # 7. Small decorative crescent above text
    crescent_size = int(size * 0.08)
    c_cx, c_cy = cx, int(cy - r * 0.55)
    cr = int(size * 0.10)
    draw.arc([c_cx-cr, c_cy-cr, c_cx+cr, c_cy+cr], 200, 340,
             fill=(*hex_to_rgb(WHITE), 60), width=max(2, size//100))

    # 8. Small circle below text
    dot_cy = int(cy + r * 0.45)
    dot_small_r = max(2, size//80)
    draw.ellipse([cx-dot_small_r, dot_cy-dot_small_r,
                  cx+dot_small_r, dot_cy+dot_small_r],
                 fill=(*hex_to_rgb(GOLD), 80))

    # 9. Subtle inner glow
    glow = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(glow)
    glow_r = int(r * 0.60)
    g_draw.ellipse([cx-glow_r, cy-glow_r, cx+glow_r, cy+glow_r],
                   fill=(*hex_to_rgb(WHITE), 5))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=size//10))
    img = Image.alpha_composite(img, glow)

    return img

def generate_all():
    print("Creating high-res icon...")
    icon = create_icon(ICON_SIZE)

    # Save Play Store icon
    playstore_path = os.path.join(BASE_DIR, 'playstore-icon.png')
    # Add rounded corners for Play Store
    ps_size = 512
    icon_ps = icon.resize((ps_size, ps_size), Image.LANCZOS)
    mask = Image.new('L', (ps_size, ps_size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([0, 0, ps_size-1, ps_size-1],
                                radius=ps_size//8, fill=255)
    icon_ps.putalpha(mask)
    icon_ps.save(playstore_path, 'PNG')
    print(f"  ✓ Play Store: {playstore_path}")

    # Save adaptive icon foreground
    adaptive_fg = icon.resize((ADAPTIVE_SIZE, ADAPTIVE_SIZE), Image.LANCZOS)
    dest = os.path.join(BASE_DIR, 'app', 'src', 'main', 'drawable', 'ic_launcher_foreground.png')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    # Adaptive icon is circular so we don't need rounded corners
    adaptive_fg.save(dest, 'PNG')
    print(f"  ✓ Adaptive foreground: {dest}")

    # Save adaptive background (solid teal)
    bg = Image.new('RGBA', (ADAPTIVE_SIZE, ADAPTIVE_SIZE), hex_to_rgb(BG_PRIMARY))
    bg_dest = os.path.join(BASE_DIR, 'app', 'src', 'main', 'drawable', 'ic_launcher_background.png')
    bg.save(bg_dest, 'PNG')
    print(f"  ✓ Adaptive background: {bg_dest}")

    # Generate all mipmap sizes
    for density, px in ANDROID_SIZES.items():
        dest_dir = os.path.join(BASE_DIR, 'app', 'src', 'main', f'mipmap-{density}')
        os.makedirs(dest_dir, exist_ok=True)

        resized = icon.resize((px, px), Image.LANCZOS)
        # For pre-API26, we need a circular mask
        mask = Image.new('L', (px, px), 0)
        mask_draw = ImageDraw.Draw(mask)
        mask_draw.ellipse([0, 0, px-1, px-1], fill=255)
        resized.putalpha(mask)

        resized.save(os.path.join(dest_dir, 'ic_launcher.png'), 'PNG')
        resized.save(os.path.join(dest_dir, 'ic_launcher_round.png'), 'PNG')
        print(f"  ✓ {density} ({px}x{px})")

    print("\n✅ All icons regenerated with calligraphy!")

if __name__ == '__main__':
    generate_all()

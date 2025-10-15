# Assets Download Instructions

Please download the following images and place them in this folder:

## 1. Hero Background Image
**Filename:** `hero-background.jpg`
**URL:** https://api.builder.io/api/v1/image/assets/TEMP/1d97e72042129732c2090cbdd2afbc097ef4802f?width=2880

## 2. WFP Logo
**Filename:** `wfp-logo.png`
**URL:** https://api.builder.io/api/v1/image/assets/TEMP/e9067dbc711b611d07f51661761f18896ea482e9?width=122

## How to Download:

### Option 1: Right-click and Save As
1. Right-click on each URL above
2. Select "Save link as..." or "Save target as..."
3. Save with the exact filename shown above

### Option 2: Command Line (if available)
```bash
# Create assets directory if it doesn't exist
mkdir -p src/assets

# Download hero background
curl "https://api.builder.io/api/v1/image/assets/TEMP/1d97e72042129732c2090cbdd2afbc097ef4802f?width=2880" -o src/assets/hero-background.jpg

# Download WFP logo
curl "https://api.builder.io/api/v1/image/assets/TEMP/e9067dbc711b611d07f51661761f18896ea482e9?width=122" -o src/assets/wfp-logo.png
```

### Option 3: Browser Download
1. Open each URL in your browser
2. The image should display or prompt for download
3. Save with the correct filename in this assets folder

## File Structure
After downloading, your assets folder should look like:
```
src/assets/
├── README.md (this file)
├── hero-background.jpg
└── wfp-logo.png
```

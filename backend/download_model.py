import sys
import urllib.request
from pathlib import Path

MODEL_DIR = Path("whisper-model")
MODEL_DIR.mkdir(exist_ok=True)

# Try multiple mirror URLs
MIRRORS = [
    "https://huggingface.co/Systran/faster-whisper-small/resolve/main",
    "https://hf-mirror.com/Systran/faster-whisper-small/resolve/main",
]

FILES = [
    ("config.json", 1024),  # Small file
    ("vocabulary.txt", 1024 * 500),  # ~500KB
    ("tokenizer.json", 1024 * 1024 * 2),  # ~2MB
    ("model.bin", 1024 * 1024 * 400),  # ~400MB (large file)
]

print("Downloading Whisper model files...")
print("This uses urllib to avoid connection issues.\n")

def download_with_urllib(url, file_path, expected_min_size):
    """Download using urllib with better error handling."""
    try:
        print(f"  Trying: {url}")
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        
        with urllib.request.urlopen(req, timeout=120) as response:
            # Check content length
            content_length = response.headers.get('Content-Length')
            if content_length:
                print(f"  Size: {int(content_length) / 1024 / 1024:.2f} MB")
            
            # Download in chunks with progress
            with open(file_path, "wb") as f:
                downloaded = 0
                chunk_size = 8192
                while True:
                    chunk = response.read(chunk_size)
                    if not chunk:
                        break
                    f.write(chunk)
                    downloaded += len(chunk)
                    if downloaded % (1024 * 1024) == 0:  # Every MB
                        print(f"  Downloaded: {downloaded / 1024 / 1024:.1f} MB", end='\r')
            
            print(f"\n  File size: {file_path.stat().st_size / 1024 / 1024:.2f} MB")
            
            # Validate size
            if file_path.stat().st_size < expected_min_size:
                raise ValueError(f"Downloaded file too small (expected >{expected_min_size} bytes)")
            
            return True
    except Exception as e:
        print(f"  ❌ Failed: {e}")
        return False

for file_name, min_size in FILES:
    file_path = MODEL_DIR / file_name
    
    if file_path.exists() and file_path.stat().st_size >= min_size:
        print(f"✅ {file_name} already exists ({file_path.stat().st_size / 1024 / 1024:.2f} MB). Skipping.")
        continue
    
    print(f"\nDownloading {file_name}...")
    
    # Try each mirror
    success = False
    for base_url in MIRRORS:
        url = f"{base_url}/{file_name}"
        if download_with_urllib(url, file_path, min_size):
            print(f"✅ {file_name} downloaded successfully.")
            success = True
            break
    
    if not success:
        print(f"\n❌ Failed to download {file_name} from all mirrors.")
        if file_path.exists():
            file_path.unlink()
        print("\nTrying alternative: Use faster-whisper's built-in download...")
        print("Run: poetry run python -c \"from faster_whisper import WhisperModel; WhisperModel('small')\"")
        sys.exit(1)

print("\n🎉 All files downloaded successfully to the 'whisper-model' folder!")

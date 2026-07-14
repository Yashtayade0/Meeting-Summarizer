"""Transcription service using faster-whisper (GPU-only, no CPU fallback).

This service uses ctranslate2 under the hood which requires CUDA.
The nvidia-cublas-cu12 and nvidia-cudnn-cu12 pip packages provide the
required DLLs (cublas64_12.dll, cudnn*.dll) without needing a
system-wide CUDA Toolkit installation.
"""

import logging
import os
import sys
from pathlib import Path
from typing import Optional, Any

from app.config import settings

logger = logging.getLogger(__name__)

_model: Optional[Any] = None


def _ensure_cuda_dlls_on_path():
    """Add nvidia pip package DLL directories to the DLL search path.

    On Windows, the nvidia-cublas-cu12 and nvidia-cudnn-cu12 packages
    install their .dll files inside the site-packages tree. Python and
    ctranslate2 won't find them unless we explicitly register the
    directories with os.add_dll_directory() AND prepend them to PATH.
    This is the root cause of 'cublas64_12.dll not found'.
    """
    if sys.platform != "win32":
        return

    # Find the site-packages directory that contains the nvidia packages
    import importlib.util
    for pkg in ("nvidia.cublas", "nvidia.cudnn"):
        spec = importlib.util.find_spec(pkg)
        if spec is None:
            continue
        # spec.submodule_search_locations gives us e.g.
        # [.../site-packages/nvidia/cublas]
        for loc in (spec.submodule_search_locations or []):
            lib_dir = os.path.join(loc, "lib")
            bin_dir = os.path.join(loc, "bin")
            for dll_dir in (lib_dir, bin_dir):
                if os.path.isdir(dll_dir):
                    # os.add_dll_directory is Python 3.8+ Windows only
                    try:
                        os.add_dll_directory(dll_dir)
                    except OSError:
                        pass
                    # Also prepend to PATH for ctranslate2's LoadLibrary calls
                    if dll_dir not in os.environ.get("PATH", ""):
                        os.environ["PATH"] = dll_dir + os.pathsep + os.environ.get("PATH", "")
                    logger.info("Added CUDA DLL directory: %s", dll_dir)


def get_whisper_model():
    """Lazily load and cache the WhisperModel singleton (GPU-only)."""
    global _model
    if _model is None:
        # Ensure CUDA DLLs are discoverable BEFORE importing ctranslate2/faster_whisper
        _ensure_cuda_dlls_on_path()

        from faster_whisper import WhisperModel  # lazy import

        # ── Force GPU-only: no CPU fallback ──
        device = "cuda"
        compute_type = "float16"

        # Try local path first, fall back to downloading from HuggingFace
        local_model_path = os.path.join(os.getcwd(), "whisper-model")

        # Check if local model exists and has the required files
        model_bin_path = os.path.join(local_model_path, "model.bin")

        if os.path.exists(model_bin_path):
            logger.info(
                "Loading faster-whisper model from local path '%s' (device=%s, compute=%s)...",
                local_model_path,
                device,
                compute_type,
            )
            model_path = local_model_path
        else:
            # Fall back to downloading
            model_size = settings.whisper_model_size
            logger.info(
                "Local model not found. Downloading faster-whisper model '%s' (device=%s, compute=%s)...",
                model_size,
                device,
                compute_type,
            )
            logger.info("This is a one-time download. If download fails due to network issues,")
            logger.info("the model will be partially cached and you can retry later.")
            model_path = model_size

        # Load model — will raise if CUDA is not available (no fallback)
        _model = WhisperModel(
            model_size_or_path=model_path,
            device=device,
            compute_type=compute_type,
            download_root=None,
            local_files_only=False,
        )
        logger.info("Whisper model loaded successfully on GPU (CUDA).")
    return _model


def transcribe_audio(file_path: str) -> str:
    """Transcribe an audio file and return the full transcript text."""
    path = Path(file_path)
    if not path.exists():
        raise FileNotFoundError(f"Audio file not found: {file_path}")

    logger.info("Starting transcription: %s", path.name)
    model = get_whisper_model()

    segments, info = model.transcribe(
        str(path),
        beam_size=1,  # Reduced from 5 to 1 for much faster greedy decoding
        language=None,
        vad_filter=True,
    )

    logger.info(
        "Detected language: %s (prob=%.2f)", info.language, info.language_probability
    )

    transcript_parts = []
    for segment in segments:
        transcript_parts.append(segment.text.strip())

    transcript = " ".join(transcript_parts)
    logger.info("Transcription complete — %d characters.", len(transcript))
    return transcript

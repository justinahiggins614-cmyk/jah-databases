"""Demo program for the Video File Size Calculator Database (video-file-size-calculator-signature).
Run: python3 demo-video-file-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# video-file-size-calculator-signature record 1: What A Video File Size Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: 1 byte = 8 bits; 1 gigabyte = 1024 megabytes.")
def _vfsv(i):
    bitrate, duration = i["bitrate"], i["duration"]
    size_mb = bitrate * duration / 8.0
    return {"size_mb": size_mb, "size_gb": size_mb / 1024.0}, None
bitrate = 10
duration = 3600
res, err = _vfsv({'bitrate': bitrate, 'duration': duration})
size_mb = res['size_mb']
size_gb = res['size_gb']
print(f"Worked example: bitrate {bitrate} megabits per second and duration {duration} seconds — size {fmt(size_mb)} megabytes, size {fmt(size_gb)} gigabytes.")
print(f"Equation: file size = {bitrate} x {duration} / 8 = {fmt(size_mb)} megabytes.")

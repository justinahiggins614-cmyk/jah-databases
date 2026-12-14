"""Demo program for the Data Storage Calculator Database (data-storage-calculator-signature).
Run: python3 demo-data-storage-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-storage-calculator-signature record 1: What A Data Storage Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
bytes = 1073741824
kilobytes = bytes / 1024
megabytes = bytes / 1048576
gigabytes = bytes / 1073741824
terabytes = bytes / 1099511627776
print(f"Worked example: size {bytes} bytes — kilobytes {fmt(kilobytes)}, megabytes {fmt(megabytes)}, gigabytes {fmt(gigabytes)}, terabytes {fmt(terabytes)}.")
print(f"Equation: gigabytes = {bytes} / 1024 / 1024 / 1024 = {fmt(gigabytes)}.")

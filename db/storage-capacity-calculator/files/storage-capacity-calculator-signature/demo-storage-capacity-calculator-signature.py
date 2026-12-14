"""Demo program for the Storage Capacity Calculator Database (storage-capacity-calculator-signature).
Run: python3 demo-storage-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# storage-capacity-calculator-signature record 1: What A Storage Capacity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
size_mb = 2.5
count = 500
total_mb = size_mb * count
total_gb = total_mb / 1024
total_tb = total_gb / 1024
print(f"Worked example: one file of {size_mb} megabytes and {count} files — total {fmt(total_mb)} megabytes, total {fmt(total_gb)} gigabytes, total {fmt(total_tb)} terabytes.")
print(f"Equation: total megabytes = {size_mb} x {count} = {fmt(total_mb)}.")

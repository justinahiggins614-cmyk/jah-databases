"""Demo program for the Mathematical Memory Compression Inventor Database (mathematical-memory-compression-inventor-signature).
Run: python3 demo-mathematical-memory-compression-inventor-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
entries = 31
bytes_per_entry = 11
raw_bytes = entries * bytes_per_entry
compression_denominator = 2
import math
compressed_numerator = raw_bytes // math.gcd(raw_bytes, compression_denominator)
compressed_denominator = compression_denominator // math.gcd(raw_bytes, compression_denominator)
saved_numerator = raw_bytes * compressed_denominator - compressed_numerator
saved_denominator = compressed_denominator
print("entries:", entries)
print("bytes per entry:", bytes_per_entry)
print("raw bytes:", raw_bytes)
print("compression denominator:", compression_denominator)
print("compressed numerator:", compressed_numerator)
print("compressed denominator:", compressed_denominator)
print("compressed decimal:", _fmt(170.5))
print("saved numerator:", saved_numerator)
print("saved denominator:", saved_denominator)
print("saved decimal:", _fmt(170.5))

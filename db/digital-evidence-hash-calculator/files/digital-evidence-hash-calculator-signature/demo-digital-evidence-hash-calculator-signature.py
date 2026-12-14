"""Demo program for the Digital Evidence Hash Calculator Database (digital-evidence-hash-calculator-signature).
Run: python3 demo-digital-evidence-hash-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-evidence-hash-calculator-signature record 1: What A Digital Evidence Hash Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: hash storage = files x hash bits / 8 (bytes); verification time = files / hashing rate (seconds). SHA-256 = 256 bits = 32 bytes; SHA-1 = 160 bits = 20 bytes; MD5 = 128 bits = 16 bytes; 8 bits = 1 byte.")
files = 10000
hash_bits = 256
rate = 500
storage_bytes = files * hash_bits / 8
verification_seconds = files / rate
print(f"Worked example: evidence files {files}, hash size {hash_bits} and hashing rate {rate} — hash storage {fmt(storage_bytes)}, verification time {fmt(verification_seconds)}.")
print(f"Equation: hash storage = {files} x {hash_bits} / 8 = {fmt(storage_bytes)}.")

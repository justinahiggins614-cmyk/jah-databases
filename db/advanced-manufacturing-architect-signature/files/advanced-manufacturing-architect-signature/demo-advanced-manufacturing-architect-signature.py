"""Demo program for the Advanced Manufacturing Architect Database (advanced-manufacturing-architect-signature).
Run: python3 demo-advanced-manufacturing-architect-signature.py
"""
record_number = 1
print("record number:", record_number)
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
batches = 2
units_per_batch = 60
total_units = batches * units_per_batch
defective_per_batch = 1
defective = batches * defective_per_batch
good = total_units - defective
common_factor = math.gcd(good, total_units)
yield_numerator = good // common_factor
yield_denominator = total_units // common_factor
yield_decimal = _fmt(good / total_units)
print("batches:", batches)
print("units per batch:", units_per_batch)
print("total units:", total_units)
print("defective per batch:", defective_per_batch)
print("defective:", defective)
print("good:", good)
print("common factor:", common_factor)
print("yield numerator:", yield_numerator)
print("yield denominator:", yield_denominator)
print("yield decimal:", yield_decimal)

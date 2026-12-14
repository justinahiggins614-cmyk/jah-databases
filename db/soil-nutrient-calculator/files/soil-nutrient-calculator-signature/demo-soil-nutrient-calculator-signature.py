"""Demo program for the Soil Nutrient Calculator Database (soil-nutrient-calculator-signature).
Run: python3 demo-soil-nutrient-calculator-signature.py
The calculator computes from the numbers given.
"""
# soil-nutrient-calculator-signature record 1: What A Soil Nutrient Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: deficit per hectare = target nitrogen - soil nitrogen; nitrogen needed = deficit x area.")
area = 5
soil = 20
target = 120
deficit_per_ha = target - soil
nitrogen_needed = area * deficit_per_ha
print(f"Worked example: area {area}, soil nitrogen {soil} and target nitrogen {target} — deficit per hectare {fmt(deficit_per_ha)}, nitrogen needed {fmt(nitrogen_needed)}.")
print(f"Equation: nitrogen needed = {area} x ({target} - {soil}) = {fmt(nitrogen_needed)}.")

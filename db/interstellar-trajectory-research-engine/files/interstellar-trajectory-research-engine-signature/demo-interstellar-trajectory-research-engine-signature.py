"""Demo program for the Interstellar Trajectory Research Engine Database (interstellar-trajectory-research-engine-signature).
Run: python3 demo-interstellar-trajectory-research-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
segments = 3
au_per_segment = 6
total_au = segments * au_per_segment
years_per_segment = 1
total_years = segments * years_per_segment
import math
common = math.gcd(total_au, total_years)
speed_num = total_au // common
speed_den = total_years // common
print("segments:", segments)
print("astronomical units per segment:", au_per_segment)
print("total astronomical units:", total_au)
print("years per segment:", years_per_segment)
print("total years:", total_years)
print("common factor:", common)
print("speed numerator:", speed_num)
print("speed denominator:", speed_den)
print("speed decimal:", _fmt(total_au / total_years))

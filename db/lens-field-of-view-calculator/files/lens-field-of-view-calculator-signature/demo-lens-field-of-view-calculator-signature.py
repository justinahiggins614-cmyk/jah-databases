"""Demo program for the Lens Field-of-View Calculator Database (lens-field-of-view-calculator-signature).
Run: python3 demo-lens-field-of-view-calculator-signature.py
The calculator computes from the numbers given.
"""
# lens-field-of-view-calculator-signature record 1: What A Lens Field-of-View Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: field of view in radians = 2 x atan(sensor width / (2 x focal length)); field of view in degrees = radians x 180 / pi.")
focal_length = 50
sensor_width = 36
fov_radians = 2 * math.atan(sensor_width / (2 * focal_length))
fov_degrees = math.degrees(fov_radians)
print(f"Worked example: focal length {focal_length} and sensor width {sensor_width} — field of view {fmt(fov_degrees)} degrees, field of view {fmt(fov_radians)} radians.")
print(f"Equation: field of view = 2 x atan({sensor_width} / (2 x {focal_length})) = {fmt(fov_degrees)}.")

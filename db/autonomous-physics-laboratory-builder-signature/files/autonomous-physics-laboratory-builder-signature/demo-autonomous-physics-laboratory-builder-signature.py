"""Demo program for the Autonomous Physics Laboratory Builder Database (autonomous-physics-laboratory-builder-signature).
Run: python3 demo-autonomous-physics-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
import math
v0 = 34
angle = 50
gravity = 9.81
doubled_angle = 2 * angle
sine_doubled = math.sin(math.radians(doubled_angle))
sine_angle = math.sin(math.radians(angle))
upward_speed = v0 * sine_angle
range_value = v0 * v0 * sine_doubled / gravity
divisor = 2
greatest_height = upward_speed * upward_speed / (divisor * gravity)
flight_time = 2 * upward_speed / gravity
print("launch speed:", v0)
print("angle:", angle)
print("doubled angle:", doubled_angle)
print("gravity:", _fmt(gravity))
print("sine of doubled angle:", _fmt(sine_doubled))
print("sine of angle:", _fmt(sine_angle))
print("upward speed:", _fmt(upward_speed))
print("divisor:", divisor)
print("range:", _fmt_sig(range_value))
print("greatest height:", _fmt(greatest_height))
print("flight time:", _fmt(flight_time))
print("final value:", _fmt_sig(range_value))
print("error bound: 0.0005")

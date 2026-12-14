"""Demo program for the Camera Exposure Calculator Database (camera-exposure-calculator-signature).
Run: python3 demo-camera-exposure-calculator-signature.py
The calculator computes from the numbers given.
"""
# camera-exposure-calculator-signature record 1: What A Camera Exposure Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: shutter speed in seconds = aperture^2 / 2^exposure value; shutter speed in milliseconds = shutter speed in seconds x 1000.")
aperture = 8
exposure_value = 13
shutter_speed_s = aperture ** 2 / 2 ** exposure_value
shutter_speed_ms = shutter_speed_s * 1000
print(f"Worked example: aperture {aperture} and exposure value {exposure_value} — shutter speed {fmt(shutter_speed_s)} seconds, shutter speed {fmt(shutter_speed_ms)} milliseconds.")
print(f"Equation: shutter speed = {aperture}^2 / 2^{exposure_value} = {fmt(shutter_speed_s)}.")

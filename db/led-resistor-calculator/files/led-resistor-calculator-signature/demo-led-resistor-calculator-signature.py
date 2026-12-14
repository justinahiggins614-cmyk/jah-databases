"""Demo program for the LED Resistor Calculator Database (led-resistor-calculator-signature).
Run: python3 demo-led-resistor-calculator-signature.py
The calculator computes from the numbers given.
"""
# led-resistor-calculator-signature record 1: What An LED Resistor Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
supply_v = 9
led_v = 2
current_ma = 20
resistance_ohms = (supply_v - led_v) * 1000 / current_ma
resistance_kohms = resistance_ohms / 1000
power_w = (supply_v - led_v) * current_ma / 1000
print(f"Worked example: supply voltage {supply_v} volts, LED voltage {led_v} volts and current {current_ma} milliamps — resistance {fmt(resistance_ohms)} ohms, resistance {fmt(resistance_kohms)} kilohms, power {fmt(power_w)} watts.")
print(f"Equation: resistance = ({supply_v} - {led_v}) x 1000 / {current_ma} = {fmt(resistance_ohms)}.")

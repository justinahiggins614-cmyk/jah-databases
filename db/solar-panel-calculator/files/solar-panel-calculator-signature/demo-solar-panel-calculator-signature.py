"""Demo program for the Solar Panel Calculator Database (solar-panel-calculator-signature).
Run: python3 demo-solar-panel-calculator-signature.py
The calculator computes from the numbers given.
"""
# solar-panel-calculator-signature record 1: What A Solar Panel Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
monthly_kwh = 900
sun_hours = 5
panel_wattage = 400
daily_kwh = monthly_kwh / 30.0
system_kw = daily_kwh / sun_hours
panels = math.ceil(system_kw * 1000.0 / panel_wattage)
print(f"Worked example: monthly use {monthly_kwh}, sun hours {sun_hours} and panel watts {panel_wattage} — daily energy {fmt(daily_kwh)} kilowatt-hours, system size {fmt(system_kw)} kilowatts, panels {fmt(panels)}.")
print(f"Equation: panels = {monthly_kwh} / 30 / {sun_hours} x 1000 / {panel_wattage} = {fmt(panels)}.")

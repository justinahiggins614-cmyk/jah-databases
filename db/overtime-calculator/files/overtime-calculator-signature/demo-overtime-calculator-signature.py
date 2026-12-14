"""Demo program for the Overtime Calculator Database (overtime-calculator-signature).
Run: python3 demo-overtime-calculator-signature.py
The calculator computes from the numbers given.
"""
# overtime-calculator-signature record 1: What An Overtime Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
hourly_rate = 20
regular_hours = 40
overtime_hours = 10
regular_pay = hourly_rate * regular_hours
overtime_pay = hourly_rate * 1.5 * overtime_hours
total_pay = regular_pay + overtime_pay
print(f"Worked example: hourly rate {hourly_rate}, {regular_hours} regular hours and {overtime_hours} overtime hours — regular pay {fmt(regular_pay)}, overtime pay {fmt(overtime_pay)}, total pay {fmt(total_pay)}.")
print(f"Equation: total pay = {fmt(regular_pay)} + {fmt(overtime_pay)} = {fmt(total_pay)}.")

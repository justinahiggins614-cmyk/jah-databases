"""Demo program for the Age Calculator + Date Duration Calculator Mix Database (age-date-duration-calculator-signature).
Run: python3 demo-age-date-duration-calculator-signature.py
The calculator computes from the numbers given.
"""
# age-date-duration-calculator-signature record 1: What An Age Calculator + Date Duration Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
start_y = 2000
start_m = 3
start_d = 15
end_y = 2026
end_m = 6
end_d = 5
start_ord = datetime.date(int(start_y), int(start_m), int(start_d)).toordinal()
end_ord = datetime.date(int(end_y), int(end_m), int(end_d)).toordinal()
total_days = end_ord - start_ord
age_years = int(end_y) - int(start_y) - (1 if (int(end_m), int(end_d)) < (int(start_m), int(start_d)) else 0)
total_months = (int(end_y) - int(start_y)) * 12 + (int(end_m) - int(start_m)) - (1 if int(end_d) < int(start_d) else 0)
total_weeks = total_days // 7
print(f"Worked example: start date {start_y}-{start_m}-{start_d} and end date {end_y}-{end_m}-{end_d} — age {fmt(age_years)} years, total days {fmt(total_days)}, total months {fmt(total_months)}, total weeks {fmt(total_weeks)}.")
print(f"Equation: age in years from {start_y}-{start_m}-{start_d} to {end_y}-{end_m}-{end_d} = {fmt(age_years)}.")

"""Demo program for the Date Duration Calculator + Business Days Calculator Mix Database (date-duration-business-days-calculator-signature).
Run: python3 demo-date-duration-business-days-calculator-signature.py
The calculator computes from the numbers given.
"""
# date-duration-business-days-calculator-signature record 1: What A Date Duration Calculator + Business Days Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
import datetime
ANCHOR = datetime.date(2024, 1, 1)
def business_days(s, e):
    n = 0
    d = math.ceil(s)
    while d < e:
        if (ANCHOR + datetime.timedelta(days=d)).weekday() < 5:
            n += 1
        d += 1
    return n
def weekend_days(s, e):
    n = 0
    d = math.ceil(s)
    while d < e:
        if (ANCHOR + datetime.timedelta(days=d)).weekday() >= 5:
            n += 1
        d += 1
    return n
start_day = 0
end_day = 10
total_days = end_day - start_day
business_days = business_days(start_day, end_day)
weekend_days = weekend_days(start_day, end_day)
weeks = total_days / 7
print(f"Worked example: start day {start_day} and end day {end_day}, counted in days since 1 January 2024 — total days {fmt(total_days)}, business days {fmt(business_days)}, weekend days {fmt(weekend_days)}, weeks {fmt(weeks)}.")
print(f"Equation: business days from day {start_day} to day {end_day} = {fmt(business_days)}.")

"""Demo program for the Week Number Calculator Database (week-number-calculator-signature).
Run: python3 demo-week-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# week-number-calculator-signature record 1: What A Week Number Calculator Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _parse_date(s):
    try:
        parts = s.split("-")
        if len(parts) != 3 or len(parts[0]) != 4 or len(parts[1]) != 2 or len(parts[2]) != 2:
            return None
        y, m, d = int(parts[0]), int(parts[1]), int(parts[2])
        return datetime.date(y, m, d)
    except Exception:
        return None
def _fmt_date(d):
    return d.isoformat()
def _daynum(d):
    return (d - datetime.date(1970, 1, 1)).days
def _date_from_daynum(n):
    return datetime.date(1970, 1, 1) + datetime.timedelta(days=n)
def _add_months(d, n):
    total = (d.year * 12 + (d.month - 1)) + n
    y, m = divmod(total, 12)
    m += 1
    leap = (y % 4 == 0 and (y % 100 != 0 or y % 400 == 0))
    dim = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
    return datetime.date(y, m, min(d.day, dim))
def _add_years(d, n):
    try:
        return datetime.date(d.year + n, d.month, d.day)
    except ValueError:
        return datetime.date(d.year + n, d.month, 28)
def _weekday(d):
    return d.strftime("%A")
def _fmt_time(jd):
    mins = int(math.floor((jd - math.floor(jd)) * 1440.0 + 0.5)) % 1440
    return "%02d:%02d" % (mins // 60, mins % 60)
def _chk_num(i, k, label):
    v = i.get(k)
    if v is None or isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v):
        return None, "Input " + label + " must be a finite number."
    return v, None
def _chk_int(i, k, label):
    v, err = _chk_num(i, k, label)
    if err:
        return None, err
    if isinstance(v, float) and v != int(v):
        return None, "Input " + label + " must be a whole number."
    return int(v), None
def _chk_choice(i, k, label, choices):
    v = i.get(k)
    if not isinstance(v, str) or v not in choices:
        return None, "Input " + label + " must be one of: " + ", ".join(choices) + "."
    return v, None
def _chk_date(i, k, label):
    v = i.get(k)
    if not isinstance(v, str):
        return None, "Input " + label + " must be a date (YYYY-MM-DD)."
    d = _parse_date(v)
    if d is None:
        return None, "Input " + label + " must be a valid date (YYYY-MM-DD)."
    return d, None
def _pet(i, key, label, extra):
    age, err = _chk_num(i, key, label)
    if err:
        return None, err
    if age < 0:
        return None, "Input " + label + " must not be negative."
    if age < 1:
        human = 15.0 * age
    elif age < 2:
        human = 15.0 + 9.0 * (age - 1.0)
    else:
        human = 24.0 + extra * (age - 2.0)
    return {"human_years": human}, None
def _wnwk(i):
    d, err = _chk_date(i, "date", "date")
    if err:
        return None, err
    iso = d.isocalendar()
    return {"iso_week": iso[1], "iso_year": iso[0],
            "day_of_year": d.timetuple().tm_yday,
            "weekday": _weekday(d)}, None
date = '2026-01-01'
res, err = _wnwk({'date': date})
iso_week = res['iso_week']
iso_year = res['iso_year']
day_of_year = res['day_of_year']
weekday = res['weekday']
print(f"Worked example: on {date} — ISO week {fmt(iso_week)}, ISO year {fmt(iso_year)}, day {fmt(day_of_year)} of the year, a {fmt(weekday)}.")
print(f"Equation: week-number date={date} ISO week = {fmt(iso_week)}.")

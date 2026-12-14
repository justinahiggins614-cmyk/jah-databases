"""Demo program for the Birthday Calculator Database (birthday-calculator-signature).
Run: python3 demo-birthday-calculator-signature.py
The calculator computes from the numbers given.
"""
# birthday-calculator-signature record 1: What A Birthday Calculator Is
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
def _brth(i):
    b, err = _chk_date(i, "birth", "birth date")
    if err:
        return None, err
    r, err = _chk_date(i, "ref", "reference date")
    if err:
        return None, err
    if r < b:
        return None, "Reference date must not be before the birth date."
    years = r.year - b.year - ((r.month, r.day) < (b.month, b.day))
    anchor = _add_years(b, years)
    months = 0
    while _add_months(anchor, months + 1) <= r:
        months += 1
    anchor2 = _add_months(anchor, months)
    days = (r - anchor2).days
    total_days = (r - b).days
    cand = _add_years(b, r.year - b.year)
    if cand < r:
        cand = _add_years(b, r.year - b.year + 1)
    nxt = (cand - r).days
    return {"years": years, "months": months, "days": days,
            "total_days": total_days, "next_birthday_days": nxt,
            "born_weekday": _weekday(b)}, None
birth = '1990-06-15'
ref = '2026-12-05'
res, err = _brth({'birth': birth, 'ref': ref})
years = res['years']
months = res['months']
days = res['days']
total_days = res['total_days']
next_birthday_days = res['next_birthday_days']
born_weekday = res['born_weekday']
print(f"Worked example: born {birth}, counted on {ref} — {fmt(years)} years old, {fmt(months)} months past the last birthday, {fmt(days)} days past the last month, {fmt(total_days)} days lived in total, {fmt(next_birthday_days)} days until the next birthday, born on a {fmt(born_weekday)}.")
print(f"Equation: birthday birth={birth} ref={ref} age in years = {fmt(years)}.")

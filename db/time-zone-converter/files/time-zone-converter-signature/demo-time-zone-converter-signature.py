"""Demo program for the Time Zone Converter Database (time-zone-converter-signature).
Run: python3 demo-time-zone-converter-signature.py
The calculator computes from the numbers given.
"""
# time-zone-converter-signature record 25: A Working Time Zone Conversion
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
def _tzcv(i):
    hour, err = _chk_int(i, "hour", "hour")
    if err:
        return None, err
    if hour < 0 or hour > 23:
        return None, "Input hour must be between 0 and 23."
    minute, err = _chk_int(i, "minute", "minute")
    if err:
        return None, err
    if minute < 0 or minute > 59:
        return None, "Input minute must be between 0 and 59."
    fo, err = _chk_num(i, "from_offset", "from offset")
    if err:
        return None, err
    if fo < -12 or fo > 14:
        return None, "Input from offset must be between -12 and 14."
    to, err = _chk_num(i, "to_offset", "to offset")
    if err:
        return None, err
    if to < -12 or to > 14:
        return None, "Input to offset must be between -12 and 14."
    total = hour * 60 + minute + int(round((to - fo) * 60.0))
    shift = total // 1440
    t = total - shift * 1440
    ch = t // 60
    cm = t % 60
    return {"converted_hour": ch, "converted_minute": cm, "day_shift": shift,
            "converted_time": "%02d:%02d" % (ch, cm)}, None
hour = 12
minute = 0
from_offset = 0
to_offset = 5.5
res, err = _tzcv({'hour': hour, 'minute': minute, 'from_offset': from_offset, 'to_offset': to_offset})
converted_hour = res['converted_hour']
converted_minute = res['converted_minute']
day_shift = res['day_shift']
converted_time = res['converted_time']
print(f"Worked example: time {hour} hours {minute} minutes, from offset {from_offset:.1f} to offset {to_offset:.1f} — converted time {fmt(converted_time)}, day shift {fmt(day_shift)}, converted hour {fmt(converted_hour)}, converted minute {fmt(converted_minute)}.")
print(f"Equation: time-zone hour={hour} minute={minute} from_offset={from_offset:.1f} to_offset={to_offset:.1f} converted time = {fmt(converted_time)}.")

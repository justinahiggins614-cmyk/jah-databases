"""Demo program for the Sunrise Sunset Calculator Database (sunrise-sunset-calculator-signature).
Run: python3 demo-sunrise-sunset-calculator-signature.py
The calculator computes from the numbers given.
"""
# sunrise-sunset-calculator-signature record 1: What A Sunrise Sunset Calculator Is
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
def _ssnr(i):
    d, err = _chk_date(i, "date", "date")
    if err:
        return None, err
    lat, err = _chk_num(i, "lat", "latitude")
    if err:
        return None, err
    if lat < -90 or lat > 90:
        return None, "Input latitude must be between -90 and 90."
    lon, err = _chk_num(i, "lon", "longitude")
    if err:
        return None, err
    if lon < -180 or lon > 180:
        return None, "Input longitude must be between -180 and 180."
    jd = _daynum(d) + 2440587.5
    n = jd - 2451545.0 + 0.0008
    js = n - lon / 360.0
    m = (357.5291 + 0.98560028 * js) % 360.0
    c = 1.9148 * math.sin(math.radians(m)) + 0.0200 * math.sin(math.radians(2.0 * m)) + 0.0003 * math.sin(math.radians(3.0 * m))
    lam = (m + c + 180.0 + 102.9372) % 360.0
    jt = 2451545.0 + js + 0.0053 * math.sin(math.radians(m)) - 0.0069 * math.sin(math.radians(2.0 * lam))
    delta = math.asin(math.sin(math.radians(lam)) * math.sin(math.radians(23.44)))
    cosw = (math.sin(math.radians(-0.83)) - math.sin(math.radians(lat)) * math.sin(delta)) / (math.cos(math.radians(lat)) * math.cos(delta))
    if cosw > 1.0:
        return None, "The sun does not rise on this date at this latitude."
    if cosw < -1.0:
        return None, "The sun does not set on this date at this latitude."
    w = math.degrees(math.acos(cosw))
    rise = jt - w / 360.0
    set_ = jt + w / 360.0
    return {"sunrise": _fmt_time(rise), "sunset": _fmt_time(set_),
            "day_length_hours": (w / 360.0) * 2.0 * 24.0}, None
date = '2026-03-20'
lat = 0
lon = 0
res, err = _ssnr({'date': date, 'lat': lat, 'lon': lon})
sunrise = res['sunrise']
sunset = res['sunset']
day_length_hours = res['day_length_hours']
print(f"Worked example: on {date} at latitude {lat:.0f} and longitude {lon:.0f} — sunrise {fmt(sunrise)} UTC, sunset {fmt(sunset)} UTC, day length {fmt(day_length_hours)} hours.")
print(f"Equation: sunrise-sunset date={date} lat={lat:.0f} lon={lon:.0f} sunrise = {fmt(sunrise)}.")

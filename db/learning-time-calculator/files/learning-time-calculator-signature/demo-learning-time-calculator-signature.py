"""Demo program for the Learning Time Calculator Database (learning-time-calculator-signature).
Run: python3 demo-learning-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# learning-time-calculator-signature record 1: What A Learning Time Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("material_pages")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The material pages must be a whole number from zero to one hundred thousand."}
    material_pages = int(_v)
    _v = inp.get("reading_speed")
    if not _is_num(_v) or _v < 1 or _v > 1000:
        return {"error": "The reading speed in pages per hour must be a number from one to one thousand."}
    reading_speed = _v
    _v = inp.get("sessions")
    if not _is_whole(_v) or _v < 1 or _v > 1000:
        return {"error": "The sessions must be a whole number from one to one thousand."}
    sessions = int(_v)
    total_hours = _r5(_div0(material_pages, reading_speed))
    hours_per_session = _r5(_div0(total_hours, sessions))
    total_minutes = _r5(total_hours * 60)
    pages_per_session = _r5(_div0(material_pages, sessions))
    return {"material_pages": material_pages, "reading_speed": reading_speed, "sessions": sessions, "total_hours": total_hours, "hours_per_session": hours_per_session, "total_minutes": total_minutes, "pages_per_session": pages_per_session}

def _inputs_phrase(inp):
    return f"material pages {_fmt(inp.get("material_pages"))}, reading speed in pages per hour {_fmt(inp.get("reading_speed"))}, sessions {_fmt(inp.get("sessions"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    material_pages = inp.get("material_pages")
    reading_speed = inp.get("reading_speed")
    sessions = inp.get("sessions")
    return f"The total hours are the material pages over the reading speed, which is {_fmt(res['total_hours'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    material_pages = inp.get("material_pages")
    reading_speed = inp.get("reading_speed")
    sessions = inp.get("sessions")
    return [f"The total hours are {_fmt(material_pages)} over {_fmt(reading_speed)}, which is {_fmt(res['total_hours'])}.", f"The hours per session are {_fmt(res['total_hours'])} over {_fmt(sessions)}, which is {_fmt(res['hours_per_session'])}.", f"The total minutes are {_fmt(res['total_hours'])} times sixty, which is {_fmt(res['total_minutes'])}."]

def alt_line(inp, res):
    material_pages = inp.get("material_pages")
    reading_speed = inp.get("reading_speed")
    sessions = inp.get("sessions")
    total_hours = res["total_hours"]
    hours_per_session = res["hours_per_session"]
    total_minutes = res["total_minutes"]
    pages_per_session = res["pages_per_session"]
    return f"Multiply the pages per session by the sessions: it gives {_fmt(res['pages_per_session'] * sessions)}, the material pages, to the nearest rounding."

def alt_agrees(inp, res):
    material_pages = inp.get("material_pages")
    reading_speed = inp.get("reading_speed")
    sessions = inp.get("sessions")
    total_hours = res["total_hours"]
    hours_per_session = res["hours_per_session"]
    total_minutes = res["total_minutes"]
    pages_per_session = res["pages_per_session"]
    return abs(pages_per_session * sessions - material_pages) < 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total hours {_fmt(res['total_hours'])}", f"hours per session {_fmt(res['hours_per_session'])}", f"total minutes {_fmt(res['total_minutes'])}", f"pages per session {_fmt(res['pages_per_session'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        material_pages = rng.randrange(0, 100001)
        reading_speed = rng.randrange(100, 100001) / 100.0
        sessions = rng.randrange(1, 1001)
        _r = calc_compute({"material_pages": material_pages, "reading_speed": reading_speed, "sessions": sessions})
        if "error" in _r:
            continue
        if _r["total_hours"] > 10:
            over += 1
    return f"100 seeded learning time calculators: {over} with more than ten and {100 - over} at or under it."

inputs = {'material_pages': 300, 'reading_speed': 30, 'sessions': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


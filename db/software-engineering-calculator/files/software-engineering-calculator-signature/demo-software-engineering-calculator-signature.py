"""Demo program for the Software Engineering Calculator Database (software-engineering-calculator-signature).
Run: python3 demo-software-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# software-engineering-calculator-signature record 1: What A Software Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


_TABS = {'lines_of_code': [1000, 5000, 10000, 50000], 'defects_found': [0, 10, 40, 120], 'developers': [2, 4, 5, 8], 'months': [1, 6, 10, 12]}
def calc_compute(inp):
    lines_of_code = inp.get("lines_of_code")
    defects_found = inp.get("defects_found")
    developers = inp.get("developers")
    months = inp.get("months")
    if not _is_whole(lines_of_code) or lines_of_code < 0:
        return {"error": "The lines of code must be a whole number of zero or more."}
    if not _is_whole(defects_found) or defects_found < 0:
        return {"error": "The defects found must be a whole number of zero or more."}
    if not _is_whole(developers) or developers < 1 or developers > 1000:
        return {"error": "The developers must be a whole number from one to one thousand."}
    if not _is_num(months) or months <= 0:
        return {"error": "The months must be a number larger than zero."}
    _dens = (defects_found / (lines_of_code / 1000.0)) if lines_of_code > 0 else 0.0
    _prod = lines_of_code / (developers * months)
    _pd = defects_found / developers
    return {"lines_of_code": int(lines_of_code), "defects_found": int(defects_found), "developers": int(developers), "months": months, "defect_density_per_kloc": _r5(_dens), "productivity_loc_per_dev_month": _r5(_prod), "defects_per_developer": _r5(_pd)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("lines of code " + _fmt(res["lines_of_code"]) + " lines".rstrip())
    parts.append("defects found " + _fmt(res["defects_found"]) + " defects".rstrip())
    parts.append("developers " + _fmt(res["developers"]) + " developers".rstrip())
    parts.append("months " + _fmt(res["months"]) + " months".rstrip())
    head = "A " + "software engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the defect density " + _fmt(res["defect_density_per_kloc"]) + (" defects per thousand lines" if "defects per thousand lines" else ""))
    _parts.append("the productivity " + _fmt(res["productivity_loc_per_dev_month"]) + (" lines per developer month" if "lines per developer month" else ""))
    _parts.append("the defects per developer " + _fmt(res["defects_per_developer"]) + (" defects" if "defects" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("lines of code " + _fmt(inp.get("lines_of_code")) + " lines".rstrip())
    parts.append("defects found " + _fmt(inp.get("defects_found")) + " defects".rstrip())
    parts.append("developers " + _fmt(inp.get("developers")) + " developers".rstrip())
    parts.append("months " + _fmt(inp.get("months")) + " months".rstrip())
    head = "A " + "software engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The defect density is 40 over 10, which is 4 defects per thousand lines.", "The productivity is 10000 over 40, which is 250 lines per developer month.", "The defects per developer are 40 over 4, which is 10.", "Each step uses the same four numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The defects per developer times the developers are " + _fmt(res["defects_per_developer"] * res["developers"]) + " defects, the same count."

def alt_agrees(inp, res):
    return abs((res["defects_per_developer"] * res["developers"]) - res["defects_found"]) <= 0.0001 * max(1.0, abs(res["defects_found"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"defect density {_fmt(res['defect_density_per_kloc'])} defects per thousand lines").rstrip(), (f"productivity {_fmt(res['productivity_loc_per_dev_month'])} lines per developer month").rstrip(), (f"defects per developer {_fmt(res['defects_per_developer'])} defects").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "lines_of_code": rng.choice(_TABS["lines_of_code"]),
            "defects_found": rng.choice(_TABS["defects_found"]),
            "developers": rng.choice(_TABS["developers"]),
            "months": rng.choice(_TABS["months"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["productivity_loc_per_dev_month"] > 300:
            over += 1
    return f"100 seeded software engineering calculators: {over} with productivity over {_fmt(300)} and {100 - over} at or under it."

inputs = {'lines_of_code': 10000, 'defects_found': 40, 'developers': 4, 'months': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


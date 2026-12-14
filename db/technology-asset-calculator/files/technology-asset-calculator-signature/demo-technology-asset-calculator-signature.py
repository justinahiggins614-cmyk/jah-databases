"""Demo program for the Technology Asset Calculator Database (technology-asset-calculator-signature).
Run: python3 demo-technology-asset-calculator-signature.py
The calculator computes from the numbers given.
"""
# technology-asset-calculator-signature record 1: What A Technology Asset Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    assets = inp.get("assets")
    value = inp.get("value_each")
    dep = inp.get("depreciation_percent")
    years = inp.get("years")
    maint = inp.get("maintenance_each")
    if not _is_whole(assets) or assets < 1:
        return {"error": "The assets must be a whole number of one or more."}
    if not _is_num(value) or value < 0:
        return {"error": "The value must be a number that is not negative."}
    if not _is_num(dep) or dep < 0 or dep > 100:
        return {"error": "The depreciation must be a number from zero to one hundred."}
    if not _is_whole(years) or years < 0:
        return {"error": "The years must be a whole number that is not negative."}
    if not _is_num(maint) or maint < 0:
        return {"error": "The maintenance must be a number that is not negative."}
    total = _r5(assets * value)
    annual = _r5(total * dep / 100)
    depreciated = _r5(total - annual * years)
    if depreciated < 0:
        depreciated = 0
    maintenance_total = _r5(assets * maint * years)
    return {"assets": int(assets), "value_each": value,
            "depreciation_percent": dep, "years": int(years), "maintenance_each": maint,
            "total_value": total, "annual_depreciation": annual,
            "depreciated_value": depreciated,
            "maintenance_total": maintenance_total,
            "net_value": _r5(depreciated - maintenance_total),
            "value_per_asset": _r5(depreciated / assets)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('assets'))} assets at {_fmt(inp.get('value_each'))} each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('assets'))} assets at {_fmt(inp.get('value_each'))} each hold "
            f"{_fmt(res['total_value'])} total value, which falls to {_fmt(res['depreciated_value'])} after "
            f"{_fmt(inp.get('years'))} years.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total value is {_fmt(inp.get('assets'))} assets times {_fmt(inp.get('value_each'))} each, which is {_fmt(res['total_value'])}.",
            f"The annual depreciation is {_fmt(res['total_value'])} times {_fmt(inp.get('depreciation_percent'))} percent, which is {_fmt(res['annual_depreciation'])}.",
            f"The maintenance total is {_fmt(inp.get('assets'))} assets times {_fmt(inp.get('maintenance_each'))} each times {_fmt(inp.get('years'))} years, which is {_fmt(res['maintenance_total'])}."]

def alt_line(inp, res):
    return (f"Work the net value again: {_fmt(res['depreciated_value'])} depreciated minus "
            f"{_fmt(res['maintenance_total'])} maintenance give the same net value of {_fmt(res['net_value'])}.")

def alt_agrees(inp, res):
    total = _r5(inp.get("assets") * inp.get("value_each"))
    annual = _r5(total * inp.get("depreciation_percent") / 100)
    depreciated = _r5(total - annual * inp.get("years"))
    if depreciated < 0:
        depreciated = 0
    return depreciated == res["depreciated_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total value {_fmt(res['total_value'])}",
            f"annual depreciation {_fmt(res['annual_depreciation'])}",
            f"depreciated value {_fmt(res['depreciated_value'])}",
            f"maintenance total {_fmt(res['maintenance_total'])}",
            f"net value {_fmt(res['net_value'])}",
            f"value per asset {_fmt(res['value_per_asset'])}"]

def seeded_hundred():
    rng = random.Random(718)
    over = 0
    for _ in range(100):
        total = rng.randrange(1, 21) * 100
        annual = total * rng.randrange(0, 21) / 100
        depreciated = total - annual * rng.randrange(0, 11)
        if depreciated > total / 2:
            over += 1
    return f"100 seeded asset sets: {over} keeping more than half their value and {100 - over} at or under it."

inputs = {'assets': 10, 'value_each': 1000, 'depreciation_percent': 10, 'years': 4, 'maintenance_each': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


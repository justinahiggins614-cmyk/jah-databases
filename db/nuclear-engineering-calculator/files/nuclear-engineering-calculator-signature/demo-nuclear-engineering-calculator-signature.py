"""Demo program for the Nuclear Engineering Calculator Database (nuclear-engineering-calculator-signature).
Run: python3 demo-nuclear-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-engineering-calculator-signature record 1: What A Nuclear Engineering Calculator Is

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


_TABS = {'initial_amount': [100, 500, 1000, 2000, 5000], 'half_life_years': [1, 5, 10, 25, 50], 'elapsed_years': [0, 5, 10, 25, 50, 100]}
def calc_compute(inp):
    initial_amount = inp.get("initial_amount")
    half_life_years = inp.get("half_life_years")
    elapsed_years = inp.get("elapsed_years")
    if not _is_num(initial_amount) or initial_amount <= 0:
        return {"error": "The starting amount must be a number larger than zero."}
    if not _is_num(half_life_years) or half_life_years <= 0:
        return {"error": "The half-life must be a number larger than zero."}
    if not _is_num(elapsed_years) or elapsed_years < 0:
        return {"error": "The time passed must be a number of zero or more."}
    _hl = elapsed_years / half_life_years
    _frac = 0.5 ** _hl
    _rem = initial_amount * _frac
    return {"initial_amount": initial_amount, "half_life_years": half_life_years, "elapsed_years": elapsed_years, "half_lives_elapsed": _r5(_hl), "fraction_remaining": _r5(_frac), "amount_remaining": _r5(_rem)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("starting amount " + _fmt(res["initial_amount"]) + " units".rstrip())
    parts.append("half-life " + _fmt(res["half_life_years"]) + " years".rstrip())
    parts.append("time passed " + _fmt(res["elapsed_years"]) + " years".rstrip())
    head = "A " + "nuclear engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the half-lives passed " + _fmt(res["half_lives_elapsed"]) + (" half-lives" if "half-lives" else ""))
    _parts.append("the fraction left " + _fmt(res["fraction_remaining"]) + (" " if "" else ""))
    _parts.append("the amount left " + _fmt(res["amount_remaining"]) + (" units" if "units" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("starting amount " + _fmt(inp.get("initial_amount")) + " units".rstrip())
    parts.append("half-life " + _fmt(inp.get("half_life_years")) + " years".rstrip())
    parts.append("time passed " + _fmt(inp.get("elapsed_years")) + " years".rstrip())
    head = "A " + "nuclear engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The half-lives passed are 20 over 10, which is 2.", "The fraction left is one half squared, which is 0.25.", "The amount left is 1000 times 0.25, which is 250.", "Each step uses the same three numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The amount left over the starting amount is " + _fmt(res["amount_remaining"] / res["initial_amount"]) + ", the same fraction."

def alt_agrees(inp, res):
    return abs((res["amount_remaining"] / res["initial_amount"]) - res["fraction_remaining"]) <= 0.0001 * max(1.0, abs(res["fraction_remaining"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"half-lives passed {_fmt(res['half_lives_elapsed'])} half-lives").rstrip(), (f"fraction left {_fmt(res['fraction_remaining'])} ").rstrip(), (f"amount left {_fmt(res['amount_remaining'])} units").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "initial_amount": rng.choice(_TABS["initial_amount"]),
            "half_life_years": rng.choice(_TABS["half_life_years"]),
            "elapsed_years": rng.choice(_TABS["elapsed_years"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["half_lives_elapsed"] > 1:
            over += 1
    return f"100 seeded nuclear engineering calculators: {over} with half-lives passed over {_fmt(1)} and {100 - over} at or under it."

inputs = {'initial_amount': 1000, 'half_life_years': 10, 'elapsed_years': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


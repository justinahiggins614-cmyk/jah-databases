"""Demo program for the Ecosystem Expansion Calculator Database (ecosystem-expansion-calculator-signature).
Run: python3 demo-ecosystem-expansion-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-expansion-calculator-signature record 1: What An Ecosystem Expansion Calculator Is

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

def calc_compute(inp):
    s = inp.get("systems")
    g = inp.get("growth_rate")
    p = inp.get("periods")
    if not _is_whole(s) or s < 1 or s > 1000:
        return {"error": "The systems must be a whole number from one to one thousand."}
    if not _is_num(g) or g <= 0 or g > 0.5:
        return {"error": "The growth rate must be a number more than zero and no more than one half."}
    if not _is_whole(p) or p < 1 or p > 24:
        return {"error": "The periods must be a whole number from one to twenty-four."}
    s = int(s)
    g = float(g)
    p = int(p)
    future = _r5(s * ((1 + g) ** p))
    added = _r5(future - s)
    return {"systems": s, "growth_rate": g, "periods": p,
            "future_systems": future,
            "added_systems": added,
            "growth_percent": _r5(added / s * 100),
            "systems_per_period": _r5(added / p)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('systems'))} systems growing by {_fmt(inp.get('growth_rate'))} "
            f"over {_fmt(inp.get('periods'))} periods")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The future systems are {_fmt(inp.get('systems'))} times one plus "
            f"{_fmt(inp.get('growth_rate'))} to the power of {_fmt(inp.get('periods'))}, which is {_fmt(res['future_systems'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The future systems are {_fmt(inp.get('systems'))} times one plus {_fmt(inp.get('growth_rate'))} to the power of {_fmt(inp.get('periods'))}, which is {_fmt(res['future_systems'])}.",
            f"The added systems are {_fmt(res['future_systems'])} minus {_fmt(inp.get('systems'))}, which is {_fmt(res['added_systems'])}.",
            f"The systems per period are {_fmt(res['added_systems'])} over {_fmt(inp.get('periods'))}, which is {_fmt(res['systems_per_period'])}."]

def alt_line(inp, res):
    return (f"Take them away: the future systems minus the added systems are "
            f"{_fmt(res['future_systems'])} minus {_fmt(res['added_systems'])}, which is "
            f"{_fmt(_r5(res['future_systems'] - res['added_systems']))}, the systems.")

def alt_agrees(inp, res):
    return _r5(res["future_systems"] - res["added_systems"]) == _r5(inp.get("systems"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"future systems {_fmt(res['future_systems'])}",
            f"added systems {_fmt(res['added_systems'])}",
            f"growth percent {_fmt(res['growth_percent'])}",
            f"systems per period {_fmt(res['systems_per_period'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 501)
        g = rng.randrange(1, 51) / 100.0
        p = rng.randrange(1, 25)
        if s * ((1 + g) ** p) > 10000:
            over += 1
    return f"100 seeded expansions: {over} with a future over ten thousand and {100 - over} at or under it."

inputs = {'systems': 100, 'growth_rate': 0.1, 'periods': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


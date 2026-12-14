"""Demo program for the Riemann Zeta Calculator Database (riemann-zeta-calculator-signature).
Run: python3 demo-riemann-zeta-calculator-signature.py
The calculator computes from the numbers given.
"""
# riemann-zeta-calculator-signature record 1: What A Riemann Zeta Calculator Is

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

_ZETA_N = 10000
_ZETA_MEMO = {}

def _zeta_parts(s):
    if s in _ZETA_MEMO:
        return _ZETA_MEMO[s]
    partial = sum(k ** (-s) for k in range(1, _ZETA_N + 1))
    tail = 1 / ((s - 1) * _ZETA_N ** (s - 1)) - 1 / (2 * _ZETA_N ** s) + s / (12 * _ZETA_N ** (s + 1))
    out = (_r5(partial + tail), _r5(partial), _r5(tail))
    _ZETA_MEMO[s] = out
    return out

def _alt_zeta(s):
    partial = sum(k ** (-s) for k in range(1, 1001))
    tail = 1 / ((s - 1) * 1000 ** (s - 1)) - 1 / (2 * 1000 ** s) + s / (12 * 1000 ** (s + 1))
    return _r5(partial + tail)

def calc_compute(inp):
    s = inp.get("s")
    if not _is_num(s) or s <= 1 or s > 20:
        return {"error": "The value must be a number larger than one and no larger than twenty."}
    s = float(s)
    zeta, partial, tail = _zeta_parts(s)
    return {"s": inp.get("s"), "zeta": zeta,
            "partial_sum": partial, "tail": tail}

def _inputs_phrase(inp):
    return (f"Counting the zeta value at {_fmt(inp.get('s'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the zeta value at {_fmt(inp.get('s'))} "
            f"gives {_fmt(res['zeta'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sum runs over the first ten thousand terms.",
            f"The partial sum is {_fmt(res['partial_sum'])}, and the tail estimate is {_fmt(res['tail'])}.",
            f"The zeta value is {_fmt(res['zeta'])}."]

def alt_line(inp, res):
    return (f"Count again with one thousand terms: "
            f"{_fmt(_alt_zeta(float(inp.get('s'))))}.")

def alt_agrees(inp, res):
    return _alt_zeta(float(inp.get("s"))) == res["zeta"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"zeta value {_fmt(res['zeta'])}",
            f"partial sum {_fmt(res['partial_sum'])}",
            f"tail estimate {_fmt(res['tail'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.choice([1.5, 2, 2.5, 3, 4, 5])
        if calc_compute({"s": s})["zeta"] > 1.5:
            over += 1
    return f"100 seeded values: {over} with a zeta value over 1.5 and {100 - over} at or under it."

inputs = {'s': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


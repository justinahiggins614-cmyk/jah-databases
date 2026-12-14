"""Demo program for the Seismology Calculator Database (seismology-calculator-signature).
Run: python3 demo-seismology-calculator-signature.py
The calculator computes from the numbers given.
"""
# seismology-calculator-signature record 1: What A Seismology Calculator Is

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
    A = inp.get("A")
    if not _is_num(A):
        return {"error": "The amplitude must be a number."}
    if A <= 0:
        return {"error": "The amplitude must be larger than zero."}
    M = _r5(math.log10(A) + 3)
    return {"A": A, "magnitude": M, "log_amplitude": _r5(math.log10(A)),
            "log_energy": _r5(1.5 * M + 4.8), "amplitude_ratio": _r5(10 ** M)}

def _inputs_phrase(inp):
    return f"An amplitude of {_fmt(inp.get('A'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The magnitude is the log of the amplitude plus three, "
            f"which is {_fmt(res['magnitude'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The log amplitude is {_fmt(res['log_amplitude'])}.",
            f"The magnitude is {_fmt(res['magnitude'])} and the log energy is {_fmt(res['log_energy'])}.",
            f"The amplitude ratio is ten raised to the magnitude, which is {_fmt(res['amplitude_ratio'])}."]

def alt_line(inp, res):
    return (f"Work the log energy straight from the magnitude: one and a half times "
            f"{_fmt(res['magnitude'])} plus four and eight tenths is {_fmt(res['log_energy'])}, the log energy.")

def alt_agrees(inp, res):
    return _r5(1.5 * res["magnitude"] + 4.8) == res["log_energy"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"magnitude {_fmt(res['magnitude'])}",
            f"log amplitude {_fmt(res['log_amplitude'])}",
            f"log energy {_fmt(res['log_energy'])}",
            f"amplitude ratio {_fmt(res['amplitude_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        A = rng.randrange(1, 1000)
        if math.log10(A) + 3 > 4:
            over += 1
    return f"100 seeded tremors: {over} with a magnitude above four and {100 - over} at or under it."

inputs = {'A': 10.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


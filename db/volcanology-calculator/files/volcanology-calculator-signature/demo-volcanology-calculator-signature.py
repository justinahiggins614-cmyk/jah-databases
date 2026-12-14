"""Demo program for the Volcanology Calculator Database (volcanology-calculator-signature).
Run: python3 demo-volcanology-calculator-signature.py
The calculator computes from the numbers given.
"""
# volcanology-calculator-signature record 1: What A Volcanology Calculator Is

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
    V = inp.get("V")
    if not _is_num(V):
        return {"error": "The volume must be a number."}
    if V <= 0:
        return {"error": "The volume must be larger than zero."}
    vei = max(0, math.floor(math.log10(V)) + 5)
    return {"V": V, "vei": vei, "log_volume": _r5(math.log10(V)),
            "cubic_m": _r5(V * 1000000000),
            "next_threshold": 0.0 if vei >= 8 else _r5(10 ** (vei - 4))}

def _inputs_phrase(inp):
    return f"A volume of {_fmt(inp.get('V'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The explosivity index is the log of the volume plus five, "
            f"which is {_fmt(res['vei'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The log volume is {_fmt(res['log_volume'])}.",
            f"The index is {_fmt(res['vei'])} and the cubic metres are {_fmt(res['cubic_m'])}.",
            f"The next threshold is {_fmt(res['next_threshold'])}."]

def alt_line(inp, res):
    if res["vei"] >= 8:
        return (f"The index is eight, the highest, so there is no next threshold, "
                f"which is {_fmt(res['next_threshold'])}.")
    return (f"Work the next threshold from the index: ten raised to {_fmt(res['vei'])} minus four "
            f"is {_fmt(res['next_threshold'])}, the next threshold.")

def alt_agrees(inp, res):
    if res["vei"] >= 8:
        return res["next_threshold"] == 0.0
    return _r5(10 ** (res["vei"] - 4)) == res["next_threshold"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"vei {_fmt(res['vei'])}",
            f"log volume {_fmt(res['log_volume'])}",
            f"cubic metres {_fmt(res['cubic_m'])}",
            f"next threshold {_fmt(res['next_threshold'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        V = rng.randrange(1, 1000) / 100
        if math.floor(math.log10(V)) + 5 >= 5:
            over += 1
    return f"100 seeded volcanoes: {over} with an index of five or more and {100 - over} under it."

inputs = {'V': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


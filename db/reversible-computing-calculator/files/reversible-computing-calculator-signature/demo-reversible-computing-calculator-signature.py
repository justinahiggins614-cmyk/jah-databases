"""Demo program for the Reversible Computing Calculator Database (reversible-computing-calculator-signature).
Run: python3 demo-reversible-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# reversible-computing-calculator-signature record 1: What A Reversible Computing Calculator Is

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
    o = inp.get("operations")
    b = inp.get("bits_per_operation")
    t = inp.get("temperature")
    if not _is_whole(o) or o < 1 or o > 100000:
        return {"error": "The operations must be a whole number from one to one hundred thousand."}
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The bits per operation must be a whole number from one to one thousand."}
    if not _is_num(t) or t <= 0 or t > 10:
        return {"error": "The temperature must be a number more than zero and no more than ten."}
    o = int(o)
    b = int(b)
    t = float(t)
    ln2 = math.log(2)
    return {"operations": o, "bits_per_operation": b, "temperature": t,
            "energy_per_bit": _r5(t * ln2),
            "minimum_energy": _r5(b * t * ln2),
            "total_bits": o * b,
            "total_energy": _r5(o * b * t * ln2)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('operations'))} operations with {_fmt(inp.get('bits_per_operation'))} bits each "
            f"at temperature {_fmt(inp.get('temperature'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The energy per bit is {_fmt(inp.get('temperature'))} times the natural log of two, "
            f"which is {_fmt(res['energy_per_bit'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The energy per bit is {_fmt(inp.get('temperature'))} times the natural log of two, which is {_fmt(res['energy_per_bit'])}.",
            f"The minimum energy is {_fmt(inp.get('bits_per_operation'))} times {_fmt(inp.get('temperature'))} times the natural log of two, which is {_fmt(res['minimum_energy'])}.",
            f"The total bits are {_fmt(inp.get('operations'))} times {_fmt(inp.get('bits_per_operation'))}, which is {_fmt(res['total_bits'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total bits over the bits per operation are "
            f"{_fmt(res['total_bits'])} over {_fmt(inp.get('bits_per_operation'))}, which is "
            f"{_fmt(res['total_bits'] // int(inp.get('bits_per_operation')))}, the operations.")

def alt_agrees(inp, res):
    return res["total_bits"] // int(inp.get("bits_per_operation")) == int(inp.get("operations"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy per bit {_fmt(res['energy_per_bit'])}",
            f"minimum energy {_fmt(res['minimum_energy'])}",
            f"total bits {_fmt(res['total_bits'])}",
            f"total energy {_fmt(res['total_energy'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(1, 10001)
        b = rng.randrange(1, 101)
        t = rng.randrange(1, 1001) / 100.0
        if o * b * t * 0.6931471805599453 > 100000:
            over += 1
    return f"100 seeded reversible runs: {over} with a total energy over a hundred thousand and {100 - over} at or under it."

inputs = {'operations': 100, 'bits_per_operation': 8, 'temperature': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


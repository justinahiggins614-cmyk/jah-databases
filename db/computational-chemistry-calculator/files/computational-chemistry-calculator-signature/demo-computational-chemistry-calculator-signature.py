"""Demo program for the Computational Chemistry Calculator Database (computational-chemistry-calculator-signature).
Run: python3 demo-computational-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-chemistry-calculator-signature record 1: What A Computational Chemistry Calculator Is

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

R_GAS = 8.314

def calc_compute(inp):
    A = inp.get("A")
    Ea = inp.get("Ea")
    T = inp.get("T")
    if not _is_num(A):
        return {"error": "The prefactor must be a number."}
    if not _is_num(Ea):
        return {"error": "The activation energy must be a number."}
    if not _is_num(T):
        return {"error": "The temperature must be a number."}
    if A <= 0:
        return {"error": "The prefactor must be larger than zero."}
    if Ea < 0:
        return {"error": "The activation energy cannot be negative."}
    if T <= 0:
        return {"error": "The temperature must be larger than zero."}
    ex = _r5(-Ea / (R_GAS * T))
    k_raw = A * math.exp(-Ea / (R_GAS * T))
    k = _r5(k_raw)
    return {"A": A, "Ea": Ea, "T": T, "exponent": ex, "rate_constant": k,
            "half_life": _r5(math.log(2) / k_raw) if k_raw > 0 else 0.0,
            "rate_at_310": _r5(A * math.exp(-Ea / (R_GAS * 310)))}

def _inputs_phrase(inp):
    return (f"A prefactor of {_fmt(inp.get('A'))}, an activation energy of {_fmt(inp.get('Ea'))}, "
            f"and a temperature of {_fmt(inp.get('T'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The rate constant is the prefactor times the exponential of the exponent, "
            f"which is {_fmt(res['rate_constant'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The exponent is minus the activation energy over the gas constant times the temperature, which is {_fmt(res['exponent'])}.",
            f"The rate constant is {_fmt(res['rate_constant'])} and the half-life is {_fmt(res['half_life'])}.",
            f"The rate at three hundred and ten is {_fmt(res['rate_at_310'])}."]

def alt_line(inp, res):
    return (f"Work the rate at three hundred and ten straight from the inputs: {_fmt(inp.get('A'))} times "
            f"the exponential of minus {_fmt(inp.get('Ea'))} over the gas constant times three hundred and ten "
            f"is {_fmt(res['rate_at_310'])}, the hotter rate.")

def alt_agrees(inp, res):
    return _r5(res["A"] * math.exp(-res["Ea"] / (R_GAS * 310))) == res["rate_at_310"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"exponent {_fmt(res['exponent'])}",
            f"rate constant {_fmt(res['rate_constant'])}",
            f"half-life {_fmt(res['half_life'])}",
            f"rate at 310 {_fmt(res['rate_at_310'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        A = rng.randrange(1, 10) * 1000
        Ea = rng.randrange(1, 6) * 10000
        T = rng.randrange(250, 350)
        if A * math.exp(-Ea / (R_GAS * T)) > 1:
            over += 1
    return f"100 seeded reactions: {over} with a rate constant above one and {100 - over} at or under it."

inputs = {'A': 1000000.0, 'Ea': 50000.0, 'T': 300.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


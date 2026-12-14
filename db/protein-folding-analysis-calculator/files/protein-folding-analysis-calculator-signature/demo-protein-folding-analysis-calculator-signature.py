"""Demo program for the Protein Folding Analysis Calculator Database (protein-folding-analysis-calculator-signature).
Run: python3 demo-protein-folding-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# protein-folding-analysis-calculator-signature record 1: What A Protein Folding Analysis Calculator Is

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
    dg = inp.get("delta_g")
    t = inp.get("temperature_k")
    if not _is_num(dg) or dg < -20 or dg > 20:
        return {"error": "The free energy change must be a number from minus twenty to twenty."}
    if not _is_num(t) or t < 100 or t > 1000:
        return {"error": "The temperature must be a number from one hundred to one thousand."}
    k = _r5(math.exp(-dg * 1000 / (8.314 * t)))
    return {"delta_g": dg, "temperature_k": t,
            "equilibrium_constant": k,
            "folded_fraction": _r5(k / (1 + k)),
            "unfolded_fraction": _r5(1 / (1 + k))}

def _inputs_phrase(inp):
    return (f"A free energy change of {_fmt(inp.get('delta_g'))} kilojoules per mole "
            f"at {_fmt(inp.get('temperature_k'))} kelvin")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The equilibrium constant is the exponential of minus "
            f"{_fmt(inp.get('delta_g'))} thousand over eight point three one four times "
            f"{_fmt(inp.get('temperature_k'))}, which is {_fmt(res['equilibrium_constant'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The equilibrium constant is the exponential of minus {_fmt(inp.get('delta_g'))} thousand over eight point three one four times {_fmt(inp.get('temperature_k'))}, which is {_fmt(res['equilibrium_constant'])}.",
            f"The folded fraction is {_fmt(res['equilibrium_constant'])} over one plus {_fmt(res['equilibrium_constant'])}, which is {_fmt(res['folded_fraction'])}.",
            f"The unfolded fraction is one over one plus {_fmt(res['equilibrium_constant'])}, which is {_fmt(res['unfolded_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the two fractions add to "
            f"{_fmt(res['folded_fraction'])} plus {_fmt(res['unfolded_fraction'])}, "
            f"which is {_fmt(_r5(res['folded_fraction'] + res['unfolded_fraction']))}, as they must.")

def alt_agrees(inp, res):
    return _r5(res["folded_fraction"] + res["unfolded_fraction"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"equilibrium constant {_fmt(res['equilibrium_constant'])}",
            f"folded fraction {_fmt(res['folded_fraction'])}",
            f"unfolded fraction {_fmt(res['unfolded_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dg = -rng.randrange(1, 6)
        t = rng.randrange(200, 400)
        k = math.exp(-dg * 1000 / (8.314 * t))
        if k / (1 + k) > 0.8:
            over += 1
    return f"100 seeded foldings: {over} with a folded fraction above eight tenths and {100 - over} at or under it."

inputs = {'delta_g': -5, 'temperature_k': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


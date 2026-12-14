"""Demo program for the Accelerator Physics Calculator Database (accelerator-physics-calculator-signature).
Run: python3 demo-accelerator-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# accelerator-physics-calculator-signature record 1: What An Accelerator Physics Calculator Is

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
    beta = inp.get("speed_fraction")
    e0 = inp.get("rest_energy_mev")
    if not _is_num(beta) or beta < 0 or beta >= 1:
        return {"error": "The speed fraction must be a number from zero up to, but not including, one."}
    if not _is_num(e0) or e0 <= 0:
        return {"error": "The rest energy must be a number greater than zero."}
    gamma = _r5(1 / math.sqrt(1 - beta * beta))
    total = _r5(gamma * e0)
    kinetic = _r5(total - e0)
    return {"speed_fraction": beta, "rest_energy_mev": e0,
            "gamma": gamma,
            "kinetic_energy_mev": kinetic,
            "total_energy_mev": total,
            "momentum_mev_c": _r5(gamma * beta * e0)}

def _inputs_phrase(inp):
    return (f"A speed fraction of {_fmt(inp.get('speed_fraction'))} with a rest energy of "
            f"{_fmt(inp.get('rest_energy_mev'))} megaelectronvolts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Gamma is one over the square root of one minus the speed fraction squared, "
            f"which is {_fmt(res['gamma'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"Gamma is one over the square root of one minus {_fmt(inp.get('speed_fraction'))} squared, which is {_fmt(res['gamma'])}.",
            f"The total energy is {_fmt(res['gamma'])} times {_fmt(inp.get('rest_energy_mev'))}, which is {_fmt(res['total_energy_mev'])} megaelectronvolts.",
            f"The kinetic energy is {_fmt(res['total_energy_mev'])} minus {_fmt(inp.get('rest_energy_mev'))}, which is {_fmt(res['kinetic_energy_mev'])} megaelectronvolts."]

def alt_line(inp, res):
    return (f"Work it the other way: the kinetic energy plus the rest energy is "
            f"{_fmt(res['kinetic_energy_mev'])} plus {_fmt(inp.get('rest_energy_mev'))}, which is "
            f"{_fmt(_r5(res['kinetic_energy_mev'] + inp.get('rest_energy_mev')))}, the total energy.")

def alt_agrees(inp, res):
    return _r5(res["kinetic_energy_mev"] + inp.get("rest_energy_mev")) == _r5(res["total_energy_mev"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gamma {_fmt(res['gamma'])}",
            f"kinetic energy {_fmt(res['kinetic_energy_mev'])} megaelectronvolts",
            f"total energy {_fmt(res['total_energy_mev'])} megaelectronvolts",
            f"momentum {_fmt(res['momentum_mev_c'])} megaelectronvolts over c"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        beta = rng.randrange(10, 100) / 100
        if 1 / math.sqrt(1 - beta * beta) > 2:
            over += 1
    return f"100 seeded accelerators: {over} with a gamma above two and {100 - over} at or under it."

inputs = {'speed_fraction': 0.3, 'rest_energy_mev': 938}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


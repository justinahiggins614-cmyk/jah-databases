"""Demo program for the Molecular Computing Calculator Database (molecular-computing-calculator-signature).
Run: python3 demo-molecular-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-computing-calculator-signature record 1: What A Molecular Computing Calculator Is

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
    m = inp.get("molecules")
    s = inp.get("states_per_molecule")
    r = inp.get("reaction_rate")
    if not _is_whole(m) or m < 1 or m > 100000:
        return {"error": "The molecules must be a whole number from one to one hundred thousand."}
    if not _is_whole(s) or s < 1 or s > 100:
        return {"error": "The states per molecule must be a whole number from one to one hundred."}
    if not _is_num(r) or r <= 0 or r > 100:
        return {"error": "The reaction rate must be a number more than zero and no more than one hundred."}
    m = int(m)
    s = int(s)
    r = float(r)
    return {"molecules": m, "states_per_molecule": s, "reaction_rate": r,
            "total_states": m * s,
            "reactions_per_second": _r5(m * r),
            "combinations": s ** min(m, 8),
            "reactions_per_state": _r5(r / s)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('molecules'))} molecules with {_fmt(inp.get('states_per_molecule'))} states each "
            f"at reaction rate {_fmt(inp.get('reaction_rate'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total states are {_fmt(inp.get('molecules'))} times "
            f"{_fmt(inp.get('states_per_molecule'))}, which is {_fmt(res['total_states'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total states are {_fmt(inp.get('molecules'))} times {_fmt(inp.get('states_per_molecule'))}, which is {_fmt(res['total_states'])}.",
            f"The reactions per second are {_fmt(inp.get('molecules'))} times {_fmt(inp.get('reaction_rate'))}, which is {_fmt(res['reactions_per_second'])}.",
            f"The reactions per state are {_fmt(inp.get('reaction_rate'))} over {_fmt(inp.get('states_per_molecule'))}, which is {_fmt(res['reactions_per_state'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total states over the molecules are "
            f"{_fmt(res['total_states'])} over {_fmt(inp.get('molecules'))}, which is "
            f"{_fmt(res['total_states'] // int(inp.get('molecules')))}, the states per molecule.")

def alt_agrees(inp, res):
    return res["total_states"] // int(inp.get("molecules")) == int(inp.get("states_per_molecule"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total states {_fmt(res['total_states'])}",
            f"reactions per second {_fmt(res['reactions_per_second'])}",
            f"combinations {_fmt(res['combinations'])}",
            f"reactions per state {_fmt(res['reactions_per_state'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10001)
        s = rng.randrange(1, 51)
        if m * s > 100000:
            over += 1
    return f"100 seeded molecular runs: {over} with total states over a hundred thousand and {100 - over} at or under it."

inputs = {'molecules': 100, 'states_per_molecule': 4, 'reaction_rate': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Modal Logic Calculator Database (modal-logic-calculator-signature).
Run: python3 demo-modal-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# modal-logic-calculator-signature record 1: What A Modal Logic Calculator Is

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

def calc_compute(inp):
    w = inp.get("worlds")
    a = inp.get("accessible")
    t = inp.get("true_count")
    if not _is_whole(w) or w < 1:
        return {"error": "The world count must be a whole number of at least one."}
    if not _is_whole(a) or a < 0 or a > w:
        return {"error": "The accessible count must be a whole number from zero to the world count."}
    if not _is_whole(t) or t < 0 or t > a:
        return {"error": "The true count must be a whole number from zero to the accessible count."}
    possible = int(t)
    necessary = int(t) if int(t) == int(a) else 0
    return {"worlds": int(w), "accessible": int(a), "true_count": int(t),
            "possible": possible, "necessary": necessary,
            "contingent": int(a) - int(t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('worlds'))} worlds, {_fmt(inp.get('accessible'))} accessible, "
            f"{_fmt(inp.get('true_count'))} true")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The possible worlds are {_fmt(res['possible'])}, "
            f"the worlds where the claim holds.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    w = inp.get("worlds")
    a = inp.get("accessible")
    t = inp.get("true_count")
    return [f"The possible worlds are the {_fmt(t)} worlds where the claim holds.",
            f"The necessary worlds are {_fmt(res['necessary'])}: the claim holds in every accessible world only when the true count equals the accessible count.",
            f"The contingent worlds are {_fmt(a)} minus {_fmt(t)}, which is {_fmt(res['contingent'])}."]

def alt_line(inp, res):
    return (f"Work it from the contingent worlds: {_fmt(res['possible'])} plus "
            f"{_fmt(res['contingent'])} is {_fmt(inp.get('accessible'))}, the accessible count.")

def alt_agrees(inp, res):
    return res["possible"] + res["contingent"] == inp.get("accessible")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible {_fmt(res['possible'])}",
            f"necessary {_fmt(res['necessary'])}",
            f"contingent {_fmt(res['contingent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = 2 + rng.randrange(0, 19)
        a = rng.randrange(0, w + 1)
        t = rng.randrange(0, a + 1)
        if t > 3:
            over += 1
    return f"100 seeded modal worlds: {over} with more than three possible worlds and {100 - over} at or under it."

inputs = {'worlds': 8, 'accessible': 6, 'true_count': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


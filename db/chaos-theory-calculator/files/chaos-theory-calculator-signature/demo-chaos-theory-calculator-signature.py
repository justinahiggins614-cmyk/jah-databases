"""Demo program for the Chaos Theory Calculator Database (chaos-theory-calculator-signature).
Run: python3 demo-chaos-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# chaos-theory-calculator-signature record 1: What A Chaos Theory Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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

def _orbit(r, x0, steps):
    x = x0
    for _ in range(steps):
        x = r * x * (1 - x)
    return x

def _orbit_expanded(r, x0, steps):
    x = x0
    for _ in range(steps):
        x = r * x - r * x * x
    return x

def calc_compute(inp):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    if not _is_num(r) or r <= 0 or r > 4:
        return {"error": "The rate must be a number larger than zero and no larger than four."}
    if not _is_num(x0) or x0 < 0 or x0 > 1:
        return {"error": "The start must be a number from zero to one."}
    if not _is_whole(steps) or steps < 0 or steps > 1000:
        return {"error": "The steps must be a whole number from zero to one thousand."}
    xp = x0 + 0.001
    if xp > 1:
        xp = 1.0
    final = _orbit(r, x0, int(steps))
    pert = _orbit(r, xp, int(steps))
    div = abs(final - pert)
    if not (math.isfinite(final) and math.isfinite(pert) and math.isfinite(div)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"r": r, "x0": x0, "steps": steps,
            "x_final": _r5(final), "x_perturbed": _r5(pert), "divergence": _r5(div)}

def _inputs_phrase(inp):
    return (f"rate {_fmt(inp.get('r'))} from a start of {_fmt(inp.get('x0'))} for "
            f"{_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"After {_fmt(inp.get('steps'))} steps at a rate of {_fmt(inp.get('r'))} from "
            f"{_fmt(inp.get('x0'))}, the value is {_fmt(res['x_final'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    one = _r5(r * x0 * (1 - x0))
    return [f"The rate is {_fmt(r)}, and the start is {_fmt(x0)}.",
            f"One step is {_fmt(r)} times {_fmt(x0)} times one less {_fmt(x0)}, which is {_fmt(one)}.",
            f"Each step feeds its own answer back into the same rule, for {_fmt(steps)} steps.",
            f"After {_fmt(steps)} steps the value is {_fmt(res['x_final'])}.",
            f"A second start one thousandth higher ends at {_fmt(res['x_perturbed'])}, so the divergence is {_fmt(res['divergence'])}."]

def alt_line(inp, res):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    xp = x0 + 0.001
    if xp > 1:
        xp = 1.0
    final_alt = _orbit_expanded(r, x0, int(steps))
    pert_alt = _orbit_expanded(r, xp, int(steps))
    div_alt = abs(final_alt - pert_alt)
    return (f"Work it in expanded form: the rate times the value less the rate times the value "
            f"squared gives {_fmt(_r5(final_alt))}, and the divergence that way is "
            f"{_fmt(_r5(div_alt))}, the same divergence.")

def alt_agrees(inp, res):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    xp = x0 + 0.001
    if xp > 1:
        xp = 1.0
    final_alt = _orbit_expanded(r, x0, int(steps))
    pert_alt = _orbit_expanded(r, xp, int(steps))
    return (abs(_r5(final_alt) - res["x_final"]) <= 0.00001
            and abs(_r5(abs(final_alt - pert_alt)) - res["divergence"]) <= 0.00001)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"final value {_fmt(res['x_final'])}",
            f"perturbed value {_fmt(res['x_perturbed'])}",
            f"divergence {_fmt(res['divergence'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = 3.5 + rng.randrange(0, 41) / 100.0
        x0 = 0.05 + rng.randrange(0, 91) / 100.0
        xp = x0 + 0.001
        if xp > 1:
            xp = 1.0
        if abs(_orbit(r, x0, 20) - _orbit(r, xp, 20)) > 0.1:
            over += 1
    return f"100 seeded orbits: {over} with a divergence over 0.1 and {100 - over} at or under it."

inputs = {'r': 3.9, 'x0': 0.5, 'steps': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


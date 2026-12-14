"""Demo program for the Predator-Prey Calculator Database (predator-prey-calculator-signature).
Run: python3 demo-predator-prey-calculator-signature.py
The calculator computes from the numbers given.
"""
# predator-prey-calculator-signature record 1: What A Predator-Prey Calculator Is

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
    prey = inp.get("prey")
    pred = inp.get("predators")
    a = inp.get("prey_growth")
    b = inp.get("predation")
    c = inp.get("conversion")
    d = inp.get("predator_death")
    if not _is_num(prey) or prey < 0:
        return {"error": "The prey must be a number that is not negative."}
    if not _is_num(pred) or pred < 0:
        return {"error": "The predators must be a number that is not negative."}
    if not _is_num(a) or a < 0 or a > 2:
        return {"error": "The prey growth must be a number from zero to two."}
    if not _is_num(b) or b < 0 or b > 0.1:
        return {"error": "The predation rate must be a number from zero to one tenth."}
    if not _is_num(c) or c < 0 or c > 1:
        return {"error": "The conversion must be a number from zero to one."}
    if not _is_num(d) or d < 0 or d > 2:
        return {"error": "The predator death rate must be a number from zero to two."}
    prey_change = _r5(a * prey - b * prey * pred)
    pred_change = _r5(c * b * prey * pred - d * pred)
    return {"prey": prey, "predators": pred, "prey_growth": a, "predation": b,
            "conversion": c, "predator_death": d,
            "prey_change": prey_change, "predator_change": pred_change,
            "next_prey": _r5(prey + prey_change),
            "next_predators": _r5(pred + pred_change)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('prey'))} prey and {_fmt(inp.get('predators'))} predators with a growth of "
            f"{_fmt(inp.get('prey_growth'))}, a predation of {_fmt(inp.get('predation'))}, a conversion of "
            f"{_fmt(inp.get('conversion'))}, and a death rate of {_fmt(inp.get('predator_death'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The next prey are {_fmt(inp.get('prey'))} plus the growth minus the predation, "
            f"which is {_fmt(res['next_prey'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The prey change is the growth minus the predation, which is {_fmt(res['prey_change'])}.",
            f"The predator change is the conversion times the predation minus the deaths, which is {_fmt(res['predator_change'])}.",
            f"The next prey are {_fmt(inp.get('prey'))} plus the prey change, which is {_fmt(res['next_prey'])}, and the next predators are {_fmt(inp.get('predators'))} plus the predator change, which is {_fmt(res['next_predators'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the prey plus the prey change is {_fmt(inp.get('prey'))} plus "
            f"{_fmt(res['prey_change'])}, which is {_fmt(_r5(inp.get('prey') + res['prey_change']))}, "
            f"the next prey, and the predators plus the predator change is {_fmt(inp.get('predators'))} plus "
            f"{_fmt(res['predator_change'])}, which is {_fmt(_r5(inp.get('predators') + res['predator_change']))}, the next predators.")

def alt_agrees(inp, res):
    return (_r5(inp.get("prey") + res["prey_change"]) == res["next_prey"]
            and _r5(inp.get("predators") + res["predator_change"]) == res["next_predators"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"next prey {_fmt(res['next_prey'])}",
            f"next predators {_fmt(res['next_predators'])}",
            f"prey change {_fmt(res['prey_change'])}",
            f"predator change {_fmt(res['predator_change'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        prey = rng.randrange(100, 1000)
        pred = rng.randrange(10, 100)
        a = (rng.randrange(10, 60)) / 100
        if prey * (1 + a - 0.01 * pred) > 200:
            over += 1
    return f"100 seeded steps: {over} with a next prey above two hundred and {100 - over} at or under it."

inputs = {'prey': 100, 'predators': 10, 'prey_growth': 0.5, 'predation': 0.01, 'conversion': 0.1, 'predator_death': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


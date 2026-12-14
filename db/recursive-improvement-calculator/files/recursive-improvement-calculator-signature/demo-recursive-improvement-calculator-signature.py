"""Demo program for the Recursive Improvement Calculator Database (recursive-improvement-calculator-signature).
Run: python3 demo-recursive-improvement-calculator-signature.py
The calculator computes from the numbers given.
"""
# recursive-improvement-calculator-signature record 1: What A Recursive Improvement Calculator Is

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
    r = inp.get("rate")
    g = inp.get("generations")
    if not _is_num(r) or r <= 0 or r >= 1:
        return {"error": "The rate must be a number more than zero and less than one."}
    if not _is_whole(g) or g < 1 or g > 20:
        return {"error": "The generations must be a whole number from one to twenty."}
    r = float(r)
    g = int(g)
    factor = _r5((1 + r) ** g)
    return {"rate": r, "generations": g,
            "improvement_factor": factor,
            "total_gain_percent": _r5((factor - 1) * 100),
            "doubling_generations": _r5(math.log(2) / math.log(1 + r)),
            "per_generation_gain": _r5(r * 100)}

def _inputs_phrase(inp):
    return (f"rate {_fmt(inp.get('rate'))} over {_fmt(inp.get('generations'))} generations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The improvement factor is {_fmt(_r5(1 + float(inp.get('rate'))))} to the "
            f"power of {_fmt(inp.get('generations'))}, which is {_fmt(res['improvement_factor'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The improvement factor is {_fmt(_r5(1 + float(inp.get('rate'))))} to the power of {_fmt(inp.get('generations'))}, which is {_fmt(res['improvement_factor'])}.",
            f"The total gain is {_fmt(res['improvement_factor'])} minus one, as a share of one hundred, which is {_fmt(res['total_gain_percent'])}.",
            f"The doubling generations are the natural log of two over the natural log of {_fmt(_r5(1 + float(inp.get('rate'))))}, which is {_fmt(res['doubling_generations'])}."]

def alt_line(inp, res):
    return (f"Add them back: the total gain plus one hundred is "
            f"{_fmt(_r5(res['total_gain_percent'] + 100))}, the improvement factor as a share of one hundred.")

def alt_agrees(inp, res):
    return _r5(res["total_gain_percent"] + 100) == _r5(res["improvement_factor"] * 100)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"improvement factor {_fmt(res['improvement_factor'])}",
            f"total gain {_fmt(res['total_gain_percent'])}",
            f"doubling generations {_fmt(res['doubling_generations'])}",
            f"gain per generation {_fmt(res['per_generation_gain'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 51) / 100.0
        g = rng.randrange(1, 21)
        if (1 + r) ** g > 10:
            over += 1
    return f"100 seeded improvements: {over} with a factor over ten and {100 - over} at or under it."

inputs = {'rate': 0.1, 'generations': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


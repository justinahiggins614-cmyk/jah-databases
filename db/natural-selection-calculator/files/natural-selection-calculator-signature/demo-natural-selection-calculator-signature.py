"""Demo program for the Natural Selection Calculator Database (natural-selection-calculator-signature).
Run: python3 demo-natural-selection-calculator-signature.py
The calculator computes from the numbers given.
"""
# natural-selection-calculator-signature record 1: What A Natural Selection Calculator Is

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
    p = inp.get("p")
    w11 = inp.get("w11")
    w12 = inp.get("w12")
    w22 = inp.get("w22")
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The allele frequency must be a number from zero to one."}
    for key, val in (("w11", w11), ("w12", w12), ("w22", w22)):
        if not _is_num(val) or val < 0 or val > 2:
            return {"error": "Each fitness must be a number from zero to two."}
    q = _r5(1 - p)
    mean = _r5(p * p * w11 + 2 * p * q * w12 + q * q * w22)
    if mean == 0:
        nxt = 0.0
    else:
        nxt = _r5(p * (p * w11 + q * w12) / mean)
    return {"p": p, "w11": w11, "w12": w12, "w22": w22, "q": q,
            "mean_fitness": mean, "next_p": nxt}

def _inputs_phrase(inp):
    return (f"An allele frequency of {_fmt(inp.get('p'))} with fitnesses "
            f"{_fmt(inp.get('w11'))}, {_fmt(inp.get('w12'))}, and {_fmt(inp.get('w22'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The mean fitness is {_fmt(inp.get('p'))} squared times {_fmt(inp.get('w11'))} "
            f"plus twice {_fmt(inp.get('p'))} times {_fmt(res['q'])} times {_fmt(inp.get('w12'))} "
            f"plus {_fmt(res['q'])} squared times {_fmt(inp.get('w22'))}, "
            f"which is {_fmt(res['mean_fitness'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The second frequency is one minus {_fmt(inp.get('p'))}, which is {_fmt(res['q'])}.",
            f"The mean fitness is {_fmt(inp.get('p'))} squared times {_fmt(inp.get('w11'))} plus twice {_fmt(inp.get('p'))} times {_fmt(res['q'])} times {_fmt(inp.get('w12'))} plus {_fmt(res['q'])} squared times {_fmt(inp.get('w22'))}, which is {_fmt(res['mean_fitness'])}.",
            f"The next frequency is {_fmt(inp.get('p'))} times its marginal fitness over the mean fitness, which is {_fmt(res['next_p'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the two marginal contributions add to "
            f"{_fmt(_r5(inp.get('p') * (inp.get('p') * inp.get('w11') + res['q'] * inp.get('w12'))))} plus "
            f"{_fmt(_r5(res['q'] * (inp.get('p') * inp.get('w12') + res['q'] * inp.get('w22'))))}, "
            f"which is {_fmt(_r5(_r5(inp.get('p') * (inp.get('p') * inp.get('w11') + res['q'] * inp.get('w12'))) + _r5(res['q'] * (inp.get('p') * inp.get('w12') + res['q'] * inp.get('w22')))))}, the mean fitness.")

def alt_agrees(inp, res):
    return _r5(_r5(inp.get("p") * (inp.get("p") * inp.get("w11") + res["q"] * inp.get("w12"))) + _r5(res["q"] * (inp.get("p") * inp.get("w12") + res["q"] * inp.get("w22")))) == res["mean_fitness"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"second frequency {_fmt(res['q'])}",
            f"mean fitness {_fmt(res['mean_fitness'])}",
            f"next frequency {_fmt(res['next_p'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(10, 100) / 100
        w11 = rng.randrange(50, 101) / 100
        w12 = rng.randrange(50, 101) / 100
        w22 = rng.randrange(50, 101) / 100
        q = 1 - p
        mean = p * p * w11 + 2 * p * q * w12 + q * q * w22
        if mean > 0.9:
            over += 1
    return f"100 seeded selections: {over} with a mean fitness above nine tenths and {100 - over} at or under it."

inputs = {'p': 0.4, 'w11': 1, 'w12': 0.9, 'w22': 0.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


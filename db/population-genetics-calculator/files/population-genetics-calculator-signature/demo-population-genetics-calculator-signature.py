"""Demo program for the Population Genetics Calculator Database (population-genetics-calculator-signature).
Run: python3 demo-population-genetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# population-genetics-calculator-signature record 1: What A Population Genetics Calculator Is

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
    n = inp.get("population")
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The allele frequency must be a number from zero to one."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The population must be a whole number from one to one hundred thousand."}
    n = int(n)
    q = _r5(1 - p)
    p2 = _r5(p * p)
    het = _r5(2 * p * q)
    q2 = _r5(q * q)
    return {"p": p, "population": n, "q": q,
            "p_squared": p2, "heterozygous": het, "q_squared": q2,
            "dominant_count": _r5(n * p2), "heterozygous_count": _r5(n * het),
            "recessive_count": _r5(n * q2)}

def _inputs_phrase(inp):
    return (f"An allele frequency of {_fmt(inp.get('p'))} in a population of "
            f"{_fmt(inp.get('population'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The dominant fraction is {_fmt(inp.get('p'))} squared, "
            f"which is {_fmt(res['p_squared'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The second allele frequency is one minus {_fmt(inp.get('p'))}, which is {_fmt(res['q'])}.",
            f"The dominant fraction is {_fmt(inp.get('p'))} squared, which is {_fmt(res['p_squared'])}.",
            f"The heterozygous fraction is twice {_fmt(inp.get('p'))} times {_fmt(res['q'])}, which is {_fmt(res['heterozygous'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the three fractions add to "
            f"{_fmt(res['p_squared'])} plus {_fmt(res['heterozygous'])} plus {_fmt(res['q_squared'])}, "
            f"which is {_fmt(_r5(res['p_squared'] + res['heterozygous'] + res['q_squared']))}, as they must.")

def alt_agrees(inp, res):
    return _r5(res["p_squared"] + res["heterozygous"] + res["q_squared"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"dominant fraction {_fmt(res['p_squared'])}",
            f"heterozygous fraction {_fmt(res['heterozygous'])}",
            f"recessive fraction {_fmt(res['q_squared'])}",
            f"dominant count {_fmt(res['dominant_count'])}",
            f"heterozygous count {_fmt(res['heterozygous_count'])}",
            f"recessive count {_fmt(res['recessive_count'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(10, 100) / 100
        if 2 * p * (1 - p) > 0.4:
            over += 1
    return f"100 seeded populations: {over} with a heterozygous fraction above four tenths and {100 - over} at or under it."

inputs = {'p': 0.4, 'population': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


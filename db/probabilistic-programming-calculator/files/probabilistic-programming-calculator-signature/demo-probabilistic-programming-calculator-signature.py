"""Demo program for the Probabilistic Programming Calculator Database (probabilistic-programming-calculator-signature).
Run: python3 demo-probabilistic-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-programming-calculator-signature record 1: What A Probabilistic Programming Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    samples = inp.get("samples")
    variables = inp.get("variables")
    chains = inp.get("chains")
    if not _is_whole(samples) or samples < 100 or samples > 1000000:
        return {"error": "The samples must be a whole number from one hundred to one million."}
    if not _is_whole(variables) or variables < 1 or variables > 100:
        return {"error": "The variables must be a whole number from one to one hundred."}
    if not _is_whole(chains) or chains < 1 or chains > 100:
        return {"error": "The chains must be a whole number from one to one hundred."}
    total = _r5(samples * chains)
    per_var = _r5(total / variables)
    runtime = _r5(total * variables / 1000)
    memory = _r5(total * 8 / 1000000)
    return {"samples": samples, "variables": variables, "chains": chains,
            "total_draws": total, "draws_per_variable": per_var,
            "runtime": runtime, "memory_mb": memory}
def _inputs_phrase(inp):
    return f"a program with {_fmt(inp.get('samples'))} samples, {_fmt(inp.get('variables'))} variables, and {_fmt(inp.get('chains'))} chains" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total draws are {_fmt(inp.get('samples'))} times {_fmt(inp.get('chains'))}, which is {_fmt(res['total_draws'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total draws are {_fmt(inp.get('samples'))} times {_fmt(inp.get('chains'))}, which is {_fmt(res['total_draws'])}." , f"The draws per variable are {_fmt(res['total_draws'])} over {_fmt(inp.get('variables'))}, which is {_fmt(res['draws_per_variable'])}." , f"The runtime is {_fmt(res['total_draws'])} times {_fmt(inp.get('variables'))} over one thousand, which is {_fmt(res['runtime'])}." ]
def alt_line(inp, res):
    return f"Check the draws per variable the other way: the total draws over the variables is {_fmt(_r5(res['total_draws'] / res['variables']))}, which is the draws per variable." 
def alt_agrees(inp, res):
    return abs(res["draws_per_variable"] - res["total_draws"] / res["variables"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total draws {_fmt(res['total_draws'])}", f"draws per variable {_fmt(res['draws_per_variable'])}", f"runtime {_fmt(res['runtime'])}", f"memory in megabytes {_fmt(res['memory_mb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"samples": rng.randrange(100, 1000001), "variables": rng.randrange(1, 101), "chains": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["total_draws"] > 1000000:
            over += 1
    return f'100 seeded probabilistic programming calculators: {over} over one million draws and {100 - over} at or under one million draws.'

inputs = {'samples': 10000, 'variables': 10, 'chains': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


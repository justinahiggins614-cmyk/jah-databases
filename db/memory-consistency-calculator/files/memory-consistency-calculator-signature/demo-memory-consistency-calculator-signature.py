"""Demo program for the Memory Consistency Calculator Database (memory-consistency-calculator-signature).
Run: python3 demo-memory-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# memory-consistency-calculator-signature record 1: What A Memory Consistency Calculator Is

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
    cores = inp.get("cores")
    ops = inp.get("operations")
    cons = inp.get("constraints")
    if not _is_whole(cores) or cores < 1 or cores > 1024:
        return {"error": "The cores must be a whole number from one to one thousand and twenty-four."}
    if not _is_whole(ops) or ops < 100 or ops > 1000000:
        return {"error": "The operations must be a whole number from one hundred to one million."}
    if not _is_whole(cons) or cons < 0 or cons > 10000:
        return {"error": "The constraints must be a whole number from zero to ten thousand."}
    per_core = _r5(ops / cores)
    ratio = _r5(cons / ops * 100)
    orderings = _r5(cores * (cores - 1) / 2)
    score = _r5(100 - ratio)
    return {"cores": cores, "operations": ops, "constraints": cons,
            "ops_per_core": per_core, "constraint_ratio": ratio,
            "orderings": orderings, "consistency_score": score}
def _inputs_phrase(inp):
    return f"a machine with {_fmt(inp.get('cores'))} cores, {_fmt(inp.get('operations'))} operations, and {_fmt(inp.get('constraints'))} constraints" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations per core are {_fmt(inp.get('operations'))} over {_fmt(inp.get('cores'))}, which is {_fmt(res['ops_per_core'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations per core are {_fmt(inp.get('operations'))} over {_fmt(inp.get('cores'))}, which is {_fmt(res['ops_per_core'])}." , f"The constraint ratio is {_fmt(inp.get('constraints'))} over {_fmt(inp.get('operations'))} times one hundred, which is {_fmt(res['constraint_ratio'])}." , f"The orderings are {_fmt(inp.get('cores'))} times {_fmt(inp.get('cores'))} minus one over two, which is {_fmt(res['orderings'])}." ]
def alt_line(inp, res):
    return f"Check the consistency score the other way: one hundred minus the constraint ratio is {_fmt(_r5(100 - res['constraint_ratio']))}, which is the consistency score." 
def alt_agrees(inp, res):
    return abs(res["consistency_score"] - (100 - res["constraint_ratio"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations per core {_fmt(res['ops_per_core'])}", f"constraint ratio {_fmt(res['constraint_ratio'])}", f"orderings {_fmt(res['orderings'])}", f"consistency score {_fmt(res['consistency_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"cores": rng.randrange(1, 1025), "operations": rng.randrange(100, 1000001), "constraints": rng.randrange(0, 10001)}
        res = calc_compute(inp)
        if res["orderings"] > 10000:
            over += 1
    return f'100 seeded memory consistency calculators: {over} over ten thousand orderings and {100 - over} at or under ten thousand orderings.'

inputs = {'cores': 8, 'operations': 10000, 'constraints': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Autonomous Code Evolution Calculator Database (autonomous-code-evolution-calculator-signature).
Run: python3 demo-autonomous-code-evolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-code-evolution-calculator-signature record 1: What An Autonomous Code Evolution Calculator Is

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
    programs = inp.get("programs")
    generations = inp.get("generations")
    mutations = inp.get("mutations")
    improvements = inp.get("improvements")
    if not _is_whole(programs) or programs < 2 or programs > 10000:
        return {"error": "The program count must be a whole number from two to ten thousand."}
    if not _is_whole(generations) or generations < 2 or generations > 1000:
        return {"error": "The generation count must be a whole number from two to one thousand."}
    if not _is_whole(mutations) or mutations < 0 or mutations > 100000:
        return {"error": "The mutation count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(improvements) or improvements < 0 or improvements > 10000:
        return {"error": "The improvement count must be a whole number from zero to ten thousand."}
    mutations_per_program = _r5(inp.get("mutations") / inp.get("programs") if inp.get("programs") > 0 else 0)
    generations_per_program = _r5(inp.get("generations") / inp.get("programs") if inp.get("programs") > 0 else 0)
    improvement_rate = _r5(inp.get("improvements") / inp.get("mutations") * 100 if inp.get("mutations") > 0 else 0)
    total_changes = _r5(inp.get("mutations") + inp.get("improvements"))
    return {"programs": programs, "generations": generations, "mutations": mutations, "improvements": improvements, "mutations_per_program": mutations_per_program, "generations_per_program": generations_per_program, "improvement_rate": improvement_rate, "total_changes": total_changes}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('programs'))}, {_fmt(inp.get('generations'))}, {_fmt(inp.get('mutations'))}, and {_fmt(inp.get('improvements'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mutations per program is {_fmt(res['mutations_per_program'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mutations per program are the mutations over the programs, which is {_fmt(res['mutations_per_program'])}." , f"The generations per program are the generations over the programs, which is {_fmt(res['generations_per_program'])}." , f"The improvement rate is the improvements over the mutations, times one hundred, which is {_fmt(res['improvement_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the mutations per program times the programs gives {_fmt(_r5(res['mutations_per_program'] * (inp.get('programs'))))} which is the mutation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['mutations_per_program'] * (inp.get('programs'))) - (inp.get('mutations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mutations per program {_fmt(res['mutations_per_program'])}", f"generations per program {_fmt(res['generations_per_program'])}", f"improvement rate {_fmt(res['improvement_rate'])}", f"total changes {_fmt(res['total_changes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'programs': rng.randrange(2, 10001), 'generations': rng.randrange(2, 1001), 'mutations': rng.randrange(0, 100001), 'improvements': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["mutations_per_program"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a mutations per program above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'programs': 20, 'generations': 10, 'mutations': 200, 'improvements': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


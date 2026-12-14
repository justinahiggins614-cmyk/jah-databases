"""Demo program for the Ontological Consistency Calculator Database (ontological-consistency-calculator-signature).
Run: python3 demo-ontological-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# ontological-consistency-calculator-signature record 1: What An Ontological Consistency Calculator Is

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
    classes = inp.get("classes")
    if not _is_whole(classes) or classes < 1 or classes > 10000:
        return {"error": "The classes must be a whole number from one to ten thousand."}
    classes = int(classes)
    axioms = inp.get("axioms")
    if not _is_whole(axioms) or axioms < 1 or axioms > 100000:
        return {"error": "The axioms must be a whole number from one to one hundred thousand."}
    axioms = int(axioms)
    conflict_pct = inp.get("conflict_pct")
    if not _is_num(conflict_pct) or conflict_pct < 0 or conflict_pct > 100:
        return {"error": "The conflict share must be a number from zero to one hundred."}
    conflicts = _r5(axioms * conflict_pct / 100)
    consistent_axioms = _r5(axioms - conflicts)
    consistency_pct = _r5(100 - conflict_pct)
    conflicts_per_class = _r5(conflicts / classes)
    return {"classes": classes, "axioms": axioms, "conflict_pct": conflict_pct, "conflicts": conflicts, "consistent_axioms": consistent_axioms, "consistency_pct": consistency_pct, "conflicts_per_class": conflicts_per_class}
def _inputs_phrase(inp):
    return f"a ontological consistency calculator of {_fmt(inp.get('classes'))} classes, {_fmt(inp.get('axioms'))} axioms, and {_fmt(inp.get('conflict_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conflicts are {_fmt(inp.get('axioms'))} times {_fmt(inp.get('conflict_pct'))} over one hundred, which is {_fmt(res['conflicts'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conflicts are {_fmt(inp.get('axioms'))} times {_fmt(inp.get('conflict_pct'))} over one hundred, which is {_fmt(res['conflicts'])}." , f"The consistent axioms are {_fmt(inp.get('axioms'))} minus {_fmt(res['conflicts'])}, which is {_fmt(res['consistent_axioms'])}." , f"The consistency share is one hundred minus {_fmt(inp.get('conflict_pct'))}, which is {_fmt(res['consistency_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the conflicts plus the consistent axioms is {_fmt(_r5(res['conflicts'] + res['consistent_axioms']))}, which is the axioms." 
def alt_agrees(inp, res):
    return abs(res["conflicts"] + res["consistent_axioms"] - res["axioms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conflicts {_fmt(res['conflicts'])}", f"consistent axioms {_fmt(res['consistent_axioms'])}", f"consistency share {_fmt(res['consistency_pct'])}", f"conflicts per class {_fmt(res['conflicts_per_class'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        classes = rng.randrange(1, 10001)
        axioms = rng.randrange(1, 100001)
        conflict_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"classes": classes, "axioms": axioms, "conflict_pct": conflict_pct})
        if "error" not in res and res["conflicts"] > 400.0:
            over += 1
    return f'100 seeded ontological consistency calculators: {over} with conflicts over 400 and {100 - over} at or under it.'

inputs = {'classes': 100, 'axioms': 1000, 'conflict_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


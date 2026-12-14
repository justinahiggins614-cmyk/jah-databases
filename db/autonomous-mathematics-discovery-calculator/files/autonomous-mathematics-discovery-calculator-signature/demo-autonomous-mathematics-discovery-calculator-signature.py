"""Demo program for the Autonomous Mathematics Discovery Calculator Database (autonomous-mathematics-discovery-calculator-signature).
Run: python3 demo-autonomous-mathematics-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-mathematics-discovery-calculator-signature record 1: What An Autonomous Mathematics Discovery Calculator Is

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
    conjectures = inp.get("conjectures")
    if not _is_whole(conjectures) or conjectures < 1 or conjectures > 10000:
        return {"error": "The conjectures must be a whole number from one to ten thousand."}
    conjectures = int(conjectures)
    tests_per_conjecture = inp.get("tests_per_conjecture")
    if not _is_whole(tests_per_conjecture) or tests_per_conjecture < 1 or tests_per_conjecture > 10000:
        return {"error": "The tests per conjecture must be a whole number from one to ten thousand."}
    tests_per_conjecture = int(tests_per_conjecture)
    success_pct = inp.get("success_pct")
    if not _is_num(success_pct) or success_pct < 0 or success_pct > 100:
        return {"error": "The success share must be a number from zero to one hundred."}
    total_tests = _r5(conjectures * tests_per_conjecture)
    proven = _r5(conjectures * success_pct / 100)
    unproven = _r5(conjectures - proven)
    proofs_per_test_pct = _r5(proven / total_tests * 100)
    return {"conjectures": conjectures, "tests_per_conjecture": tests_per_conjecture, "success_pct": success_pct, "total_tests": total_tests, "proven": proven, "unproven": unproven, "proofs_per_test_pct": proofs_per_test_pct}
def _inputs_phrase(inp):
    return f"a autonomous mathematics discovery calculator of {_fmt(inp.get('conjectures'))} conjectures, {_fmt(inp.get('tests_per_conjecture'))} tests, and {_fmt(inp.get('success_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total tests are {_fmt(inp.get('conjectures'))} times {_fmt(inp.get('tests_per_conjecture'))}, which is {_fmt(res['total_tests'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total tests are {_fmt(inp.get('conjectures'))} times {_fmt(inp.get('tests_per_conjecture'))}, which is {_fmt(res['total_tests'])}." , f"The proven conjectures are {_fmt(inp.get('conjectures'))} times {_fmt(inp.get('success_pct'))} over one hundred, which is {_fmt(res['proven'])}." , f"The unproven conjectures are {_fmt(inp.get('conjectures'))} minus {_fmt(res['proven'])}, which is {_fmt(res['unproven'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the proven plus the unproven is {_fmt(_r5(res['proven'] + res['unproven']))}, which is the conjectures." 
def alt_agrees(inp, res):
    return abs(res["proven"] + res["unproven"] - res["conjectures"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total tests {_fmt(res['total_tests'])}", f"proven conjectures {_fmt(res['proven'])}", f"unproven conjectures {_fmt(res['unproven'])}", f"proofs per test share {_fmt(res['proofs_per_test_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        conjectures = rng.randrange(1, 10001)
        tests_per_conjecture = rng.randrange(1, 10001)
        success_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"conjectures": conjectures, "tests_per_conjecture": tests_per_conjecture, "success_pct": success_pct})
        if "error" not in res and res["total_tests"] > 1000.0:
            over += 1
    return f'100 seeded autonomous mathematics discovery calculators: {over} with total tests over 1000 and {100 - over} at or under it.'

inputs = {'conjectures': 100, 'tests_per_conjecture': 10, 'success_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


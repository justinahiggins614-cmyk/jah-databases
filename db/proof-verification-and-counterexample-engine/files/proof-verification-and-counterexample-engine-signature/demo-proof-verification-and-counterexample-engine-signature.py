"""Demo program for the Proof Verification and Counterexample Engine Database (proof-verification-and-counterexample-engine-signature).
Run: python3 demo-proof-verification-and-counterexample-engine-signature.py
The calculator computes from the numbers given.
"""
# proof-verification-and-counterexample-engine-signature record 1: What A Proof Verification and Counterexample Engine Is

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
    proofs = inp.get("proofs")
    checks = inp.get("checks")
    counterexamples = inp.get("counterexamples")
    steps = inp.get("steps")
    if not _is_whole(proofs) or proofs < 1 or proofs > 10000:
        return {"error": "The proof count must be a whole number from one to ten thousand."}
    if not _is_whole(checks) or checks < 1 or checks > 100000:
        return {"error": "The check count must be a whole number from one to one hundred thousand."}
    if not _is_whole(counterexamples) or counterexamples < 0 or counterexamples > 10000:
        return {"error": "The counterexample count must be a whole number from zero to ten thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    checks_per_proof = _r5(inp.get("checks") / inp.get("proofs") if inp.get("proofs") > 0 else 0)
    counterexamples_per_proof = _r5(inp.get("counterexamples") / inp.get("proofs") if inp.get("proofs") > 0 else 0)
    counterexample_rate = _r5(inp.get("counterexamples") / inp.get("proofs") * 100 if inp.get("proofs") > 0 else 0)
    total_checks = _r5(inp.get("checks") * inp.get("proofs"))
    return {"proofs": proofs, "checks": checks, "counterexamples": counterexamples, "steps": steps, "checks_per_proof": checks_per_proof, "counterexamples_per_proof": counterexamples_per_proof, "counterexample_rate": counterexample_rate, "total_checks": total_checks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('proofs'))}, {_fmt(inp.get('checks'))}, {_fmt(inp.get('counterexamples'))}, and {_fmt(inp.get('steps'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The checks per proof is {_fmt(res['checks_per_proof'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The checks per proof are the checks over the proofs, which is {_fmt(res['checks_per_proof'])}." , f"The counterexamples per proof are the counterexamples over the proofs, which is {_fmt(res['counterexamples_per_proof'])}." , f"The counterexample rate is the counterexamples over the proofs, times one hundred, which is {_fmt(res['counterexample_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the checks per proof times the proofs gives {_fmt(_r5(res['checks_per_proof'] * (inp.get('proofs'))))} which is the check count." 
def alt_agrees(inp, res):
    return abs(_r5(res['checks_per_proof'] * (inp.get('proofs'))) - (inp.get('checks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"checks per proof {_fmt(res['checks_per_proof'])}", f"counterexamples per proof {_fmt(res['counterexamples_per_proof'])}", f"counterexample rate {_fmt(res['counterexample_rate'])}", f"total checks {_fmt(res['total_checks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'proofs': rng.randrange(1, 10001), 'checks': rng.randrange(1, 100001), 'counterexamples': rng.randrange(0, 10001), 'steps': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["checks_per_proof"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a checks per proof above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'proofs': 10, 'checks': 1000, 'counterexamples': 4, 'steps': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


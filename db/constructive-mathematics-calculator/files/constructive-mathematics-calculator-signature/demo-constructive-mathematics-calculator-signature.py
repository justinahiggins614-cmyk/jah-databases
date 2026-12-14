"""Demo program for the Constructive Mathematics Calculator Database (constructive-mathematics-calculator-signature).
Run: python3 demo-constructive-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# constructive-mathematics-calculator-signature record 1: What A Constructive Mathematics Calculator Is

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
    constructions = inp.get("constructions")
    checks = inp.get("checks")
    if not _is_whole(proofs) or proofs < 1 or proofs > 1000:
        return {"error": "The proofs must be a whole number from one to one thousand."}
    if not _is_whole(constructions) or constructions < 1 or constructions > 1000:
        return {"error": "The constructions must be a whole number from one to one thousand."}
    if not _is_whole(checks) or checks < 1 or checks > 10000:
        return {"error": "The checks must be a whole number from one to ten thousand."}
    success_rate = _r5(constructions / proofs * 100)
    checks_per_proof = _r5(checks / proofs)
    total_work = _r5(proofs + constructions + checks)
    verified = _r5(constructions * checks / proofs)
    return {"proofs": int(proofs), "constructions": int(constructions), "checks": int(checks), "success_rate": success_rate, "checks_per_proof": checks_per_proof, "total_work": total_work, "verified": verified}
def _inputs_phrase(inp):
    return f"A constructive mathematics calculator with proofs {_fmt(inp.get('proofs'))}, constructions {_fmt(inp.get('constructions'))}, checks {_fmt(inp.get('checks'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The success rate is {_fmt(inp.get('constructions'))} over {_fmt(inp.get('proofs'))} times one hundred, which is {_fmt(res['success_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The success rate is {_fmt(inp.get('constructions'))} over {_fmt(inp.get('proofs'))} times one hundred, which is {_fmt(res['success_rate'])}.", f"The checks per proof are {_fmt(inp.get('checks'))} over {_fmt(inp.get('proofs'))}, which is {_fmt(res['checks_per_proof'])}.", f"The total work is {_fmt(inp.get('proofs'))} plus {_fmt(inp.get('constructions'))} plus {_fmt(inp.get('checks'))}, which is {_fmt(res['total_work'])}."]
def alt_line(inp, res):
    return f"Check the success rate the other way: the constructions over the proofs times one hundred is {_fmt(_r5(res['constructions'] / res['proofs'] * 100))}, which is the success rate."
def alt_agrees(inp, res):
    return abs(res['success_rate'] - (res['constructions'] / res['proofs'] * 100)) <= 0.00001 * max(1, abs(res['success_rate']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"success rate {_fmt(res['success_rate'])}", f"checks per proof {_fmt(res['checks_per_proof'])}", f"total work {_fmt(res['total_work'])}", f"verified {_fmt(res['verified'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"proofs": rng.randrange(1, 1001), "constructions": rng.randrange(1, 1001), "checks": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['success_rate'] > 50:
            over += 1
    return f'100 seeded constructive mathematics calculators: {over} with success rate over 50 and {100 - over} at or under it.'

inputs = {'proofs': 50, 'constructions': 40, 'checks': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


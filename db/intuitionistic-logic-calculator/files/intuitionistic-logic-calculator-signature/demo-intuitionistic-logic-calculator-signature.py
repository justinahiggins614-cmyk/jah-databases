"""Demo program for the Intuitionistic Logic Calculator Database (intuitionistic-logic-calculator-signature).
Run: python3 demo-intuitionistic-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# intuitionistic-logic-calculator-signature record 1: What An Intuitionistic Logic Calculator Is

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
    propositions = inp.get("propositions")
    proofs = inp.get("proofs")
    countermodels = inp.get("countermodels")
    if not _is_whole(propositions) or propositions < 1 or propositions > 1000:
        return {"error": "The propositions must be a whole number from one to one thousand."}
    if not _is_whole(proofs) or proofs < 0 or proofs > 1000:
        return {"error": "The proofs must be a whole number from zero to one thousand."}
    if not _is_whole(countermodels) or countermodels < 0 or countermodels > 1000:
        return {"error": "The countermodels must be a whole number from zero to one thousand."}
    proved_pct = _r5(proofs / propositions * 100)
    unproved = _r5(propositions - proofs)
    decidable = _r5(proofs + countermodels)
    undecided = _r5(max(0, propositions - proofs - countermodels))
    return {"propositions": int(propositions), "proofs": int(proofs), "countermodels": int(countermodels), "proved_pct": proved_pct, "unproved": unproved, "decidable": decidable, "undecided": undecided}
def _inputs_phrase(inp):
    return f"An intuitionistic logic calculator with propositions {_fmt(inp.get('propositions'))}, proofs {_fmt(inp.get('proofs'))}, countermodels {_fmt(inp.get('countermodels'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The proved share is {_fmt(inp.get('proofs'))} over {_fmt(inp.get('propositions'))} times one hundred, which is {_fmt(res['proved_pct'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The proved share is {_fmt(inp.get('proofs'))} over {_fmt(inp.get('propositions'))} times one hundred, which is {_fmt(res['proved_pct'])}.", f"The unproved are {_fmt(inp.get('propositions'))} minus {_fmt(inp.get('proofs'))}, which is {_fmt(res['unproved'])}.", f"The decidable are {_fmt(inp.get('proofs'))} plus {_fmt(inp.get('countermodels'))}, which is {_fmt(res['decidable'])}."]
def alt_line(inp, res):
    return f"Check the proved share the other way: the proofs over the propositions times one hundred is {_fmt(_r5(res['proofs'] / res['propositions'] * 100))}, which is the proved share."
def alt_agrees(inp, res):
    return abs(res['proved_pct'] - (res['proofs'] / res['propositions'] * 100)) <= 0.00001 * max(1, abs(res['proved_pct']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"proved share {_fmt(res['proved_pct'])}", f"unproved {_fmt(res['unproved'])}", f"decidable {_fmt(res['decidable'])}", f"undecided {_fmt(res['undecided'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"propositions": rng.randrange(1, 1001), "proofs": rng.randrange(0, 1001), "countermodels": rng.randrange(0, 1001)}
        res = calc_compute(inp)
        if "error" not in res and res['proved_pct'] > 50:
            over += 1
    return f'100 seeded intuitionistic logic calculators: {over} with proved share over 50 and {100 - over} at or under it.'

inputs = {'propositions': 100, 'proofs': 60, 'countermodels': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


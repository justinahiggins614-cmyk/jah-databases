"""Demo program for the Knowledge Reasoning Calculator Database (knowledge-reasoning-calculator-signature).
Run: python3 demo-knowledge-reasoning-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-reasoning-calculator-signature record 1: What A Knowledge Reasoning Calculator Is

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
    rules = inp.get("rules")
    if not _is_whole(rules) or rules < 1 or rules > 10000:
        return {"error": "The rules must be a whole number from one to ten thousand."}
    rules = int(rules)
    facts = inp.get("facts")
    if not _is_whole(facts) or facts < 1 or facts > 100000:
        return {"error": "The facts must be a whole number from one to one hundred thousand."}
    facts = int(facts)
    inference_pct = inp.get("inference_pct")
    if not _is_num(inference_pct) or inference_pct < 0 or inference_pct > 100:
        return {"error": "The inference share must be a number from zero to one hundred."}
    derivations = _r5(rules * facts / 1000)
    new_facts = _r5(derivations * inference_pct / 100)
    total_facts = _r5(facts + new_facts)
    growth_pct = _r5(new_facts / facts * 100)
    return {"rules": rules, "facts": facts, "inference_pct": inference_pct, "derivations": derivations, "new_facts": new_facts, "total_facts": total_facts, "growth_pct": growth_pct}
def _inputs_phrase(inp):
    return f"a knowledge reasoning calculator of {_fmt(inp.get('rules'))} rules, {_fmt(inp.get('facts'))} facts, and {_fmt(inp.get('inference_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The derivations are {_fmt(inp.get('rules'))} times {_fmt(inp.get('facts'))} over one thousand, which is {_fmt(res['derivations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The derivations are {_fmt(inp.get('rules'))} times {_fmt(inp.get('facts'))} over one thousand, which is {_fmt(res['derivations'])}." , f"The new facts are {_fmt(res['derivations'])} times {_fmt(inp.get('inference_pct'))} over one hundred, which is {_fmt(res['new_facts'])}." , f"The total facts are {_fmt(inp.get('facts'))} plus {_fmt(res['new_facts'])}, which is {_fmt(res['total_facts'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the facts plus the new facts is {_fmt(_r5(res['facts'] + res['new_facts']))}, which is the total facts." 
def alt_agrees(inp, res):
    return abs(res["facts"] + res["new_facts"] - res["total_facts"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"derivations {_fmt(res['derivations'])}", f"new facts {_fmt(res['new_facts'])}", f"total facts {_fmt(res['total_facts'])}", f"growth share {_fmt(res['growth_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rules = rng.randrange(1, 10001)
        facts = rng.randrange(1, 100001)
        inference_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"rules": rules, "facts": facts, "inference_pct": inference_pct})
        if "error" not in res and res["derivations"] > 100.0:
            over += 1
    return f'100 seeded knowledge reasoning calculators: {over} with derivations over 100 and {100 - over} at or under it.'

inputs = {'rules': 100, 'facts': 1000, 'inference_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Machine Reasoning Calculator Database (machine-reasoning-calculator-signature).
Run: python3 demo-machine-reasoning-calculator-signature.py
The calculator computes from the numbers given.
"""
# machine-reasoning-calculator-signature record 1: What A Machine Reasoning Calculator Is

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
    facts = inp.get("facts")
    steps = inp.get("inference_steps")
    if not _is_whole(rules) or rules < 10 or rules > 100000:
        return {"error": "The rules must be a whole number from ten to one hundred thousand."}
    if not _is_whole(facts) or facts < 10 or facts > 1000000:
        return {"error": "The facts must be a whole number from ten to one million."}
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": "The inference steps must be a whole number from one to ten thousand."}
    inf = _r5(rules * facts / 1000)
    fpr = _r5(facts / rules)
    spi = _r5(steps / inf)
    cov = _r5(facts / (facts + rules) * 100)
    return {"rules": rules, "facts": facts, "inference_steps": steps,
            "inferences": inf, "facts_per_rule": fpr,
            "steps_per_inference": spi, "coverage": cov}
def _inputs_phrase(inp):
    return f"a mind with {_fmt(inp.get('rules'))} rules, {_fmt(inp.get('facts'))} facts, and {_fmt(inp.get('inference_steps'))} inference steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The inferences are {_fmt(inp.get('rules'))} times {_fmt(inp.get('facts'))} over one thousand, which is {_fmt(res['inferences'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The inferences are {_fmt(inp.get('rules'))} times {_fmt(inp.get('facts'))} over one thousand, which is {_fmt(res['inferences'])}." , f"The facts per rule are {_fmt(inp.get('facts'))} over {_fmt(inp.get('rules'))}, which is {_fmt(res['facts_per_rule'])}." , f"The steps per inference are {_fmt(inp.get('inference_steps'))} over {_fmt(res['inferences'])}, which is {_fmt(res['steps_per_inference'])}." ]
def alt_line(inp, res):
    return f"Check the facts the other way: the coverage over one hundred times the facts plus the rules is {_fmt(_r5(res['coverage'] / 100 * (res['facts'] + res['rules'])))}, which is close to the facts." 
def alt_agrees(inp, res):
    return abs(res["facts"] - res["coverage"] / 100 * (res["facts"] + res["rules"])) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"inferences {_fmt(res['inferences'])}", f"facts per rule {_fmt(res['facts_per_rule'])}", f"steps per inference {_fmt(res['steps_per_inference'])}", f"coverage {_fmt(res['coverage'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"rules": rng.randrange(10, 100001), "facts": rng.randrange(10, 1000001), "inference_steps": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if res["inferences"] > 1000000:
            over += 1
    return f'100 seeded machine reasoning calculators: {over} over one million inferences and {100 - over} at or under one million inferences.'

inputs = {'rules': 100, 'facts': 10000, 'inference_steps': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


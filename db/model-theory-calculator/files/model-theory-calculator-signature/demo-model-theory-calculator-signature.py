"""Demo program for the Model Theory Calculator Database (model-theory-calculator-signature).
Run: python3 demo-model-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-theory-calculator-signature record 1: What A Model Theory Calculator Is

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
    domain_size = inp.get("domain_size")
    relations = inp.get("relations")
    sentences = inp.get("sentences")
    if not _is_whole(domain_size) or domain_size < 1 or domain_size > 100:
        return {"error": "The domain size must be a whole number from one to one hundred."}
    if not _is_whole(relations) or relations < 1 or relations > 10:
        return {"error": "The relations must be a whole number from one to ten."}
    if not _is_whole(sentences) or sentences < 1 or sentences > 1000:
        return {"error": "The sentences must be a whole number from one to one thousand."}
    interpretations = _r5(math.pow(domain_size, relations))
    models = _r5(interpretations / 10)
    satisfaction_rate = _r5(sentences / domain_size)
    theories = _r5(sentences * relations)
    return {"domain_size": int(domain_size), "relations": int(relations), "sentences": int(sentences), "interpretations": interpretations, "models": models, "satisfaction_rate": satisfaction_rate, "theories": theories}
def _inputs_phrase(inp):
    return f"A model theory calculator with domain size {_fmt(inp.get('domain_size'))}, relations {_fmt(inp.get('relations'))}, sentences {_fmt(inp.get('sentences'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interpretations are {_fmt(inp.get('domain_size'))} to the power of {_fmt(inp.get('relations'))}, which is {_fmt(res['interpretations'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The interpretations are {_fmt(inp.get('domain_size'))} to the power of {_fmt(inp.get('relations'))}, which is {_fmt(res['interpretations'])}.", f"The models are {_fmt(res['interpretations'])} over ten, which is {_fmt(res['models'])}.", f"The satisfaction rate is {_fmt(inp.get('sentences'))} over {_fmt(inp.get('domain_size'))}, which is {_fmt(res['satisfaction_rate'])}."]
def alt_line(inp, res):
    return f"Check the interpretations the other way: the domain size to the power of the relations is {_fmt(_r5(math.pow(res['domain_size'], res['relations'])))}, which is the interpretations."
def alt_agrees(inp, res):
    return abs(res['interpretations'] - (math.pow(res['domain_size'], res['relations']))) <= 0.00001 * max(1, abs(res['interpretations']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interpretations {_fmt(res['interpretations'])}", f"models {_fmt(res['models'])}", f"satisfaction rate {_fmt(res['satisfaction_rate'])}", f"theories {_fmt(res['theories'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"domain_size": rng.randrange(1, 101), "relations": rng.randrange(1, 11), "sentences": rng.randrange(1, 1001)}
        res = calc_compute(inp)
        if "error" not in res and res['interpretations'] > 10000:
            over += 1
    return f'100 seeded model theory calculators: {over} with interpretations over 10000 and {100 - over} at or under it.'

inputs = {'domain_size': 10, 'relations': 4, 'sentences': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


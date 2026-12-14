"""Demo program for the Self Expanding Research Calculator Database (self-expanding-research-calculator-signature).
Run: python3 demo-self-expanding-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-expanding-research-calculator-signature record 1: What A Self Expanding Research Calculator Is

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
    seed_topics = inp.get("seed_topics")
    if not _is_whole(seed_topics) or seed_topics < 1 or seed_topics > 1000:
        return {"error": "The seed topics must be a whole number from one to one thousand."}
    seed_topics = int(seed_topics)
    expansion_factor = inp.get("expansion_factor")
    if not _is_num(expansion_factor) or expansion_factor < 1 or expansion_factor > 10:
        return {"error": "The expansion factor must be a number from one to ten."}
    generations = inp.get("generations")
    if not _is_whole(generations) or generations < 1 or generations > 10:
        return {"error": "The generations must be a whole number from one to ten."}
    generations = int(generations)
    topics_gen1 = _r5(seed_topics * expansion_factor)
    topics_final = _r5(seed_topics * math.pow(expansion_factor, generations))
    growth = _r5(topics_final - seed_topics)
    total_topics = _r5(seed_topics + topics_gen1 + topics_final)
    return {"seed_topics": seed_topics, "expansion_factor": expansion_factor, "generations": generations, "topics_gen1": topics_gen1, "topics_final": topics_final, "growth": growth, "total_topics": total_topics}
def _inputs_phrase(inp):
    return f"a self-expanding research calculator of {_fmt(inp.get('seed_topics'))} topics, {_fmt(inp.get('expansion_factor'))} factor, and {_fmt(inp.get('generations'))} generations"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first generation topics are {_fmt(inp.get('seed_topics'))} times {_fmt(inp.get('expansion_factor'))}, which is {_fmt(res['topics_gen1'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first generation topics are {_fmt(inp.get('seed_topics'))} times {_fmt(inp.get('expansion_factor'))}, which is {_fmt(res['topics_gen1'])}." , f"The final topics are {_fmt(inp.get('seed_topics'))} times the expansion factor raised to {_fmt(inp.get('generations'))}, which is {_fmt(res['topics_final'])}." , f"The growth is {_fmt(res['topics_final'])} minus {_fmt(inp.get('seed_topics'))}, which is {_fmt(res['growth'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the growth plus the seed topics is {_fmt(_r5(res['growth'] + res['seed_topics']))}, which is the final topics." 
def alt_agrees(inp, res):
    return abs(res["growth"] + res["seed_topics"] - res["topics_final"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first generation topics {_fmt(res['topics_gen1'])}", f"final topics {_fmt(res['topics_final'])}", f"growth {_fmt(res['growth'])}", f"total topics {_fmt(res['total_topics'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        seed_topics = rng.randrange(1, 1001)
        expansion_factor = rng.randrange(100, 1001) / 100
        generations = rng.randrange(1, 11)
        res = calc_compute({"seed_topics": seed_topics, "expansion_factor": expansion_factor, "generations": generations})
        if "error" not in res and res["topics_gen1"] > 20.0:
            over += 1
    return f'100 seeded self-expanding research calculators: {over} with first generation topics over 20 and {100 - over} at or under it.'

inputs = {'seed_topics': 10, 'expansion_factor': 2, 'generations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


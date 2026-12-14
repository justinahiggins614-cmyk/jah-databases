"""Demo program for the Machine Creativity Evaluation Engine Database (machine-creativity-evaluation-engine-signature).
Run: python3 demo-machine-creativity-evaluation-engine-signature.py
The calculator computes from the numbers given.
"""
# machine-creativity-evaluation-engine-signature record 1: What A Machine Creativity Evaluation Engine Is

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
    works = inp.get("works")
    judges = inp.get("judges")
    scores = inp.get("scores")
    novel = inp.get("novel")
    if not _is_whole(works) or works < 2 or works > 1000:
        return {"error": "The work count must be a whole number from two to one thousand."}
    if not _is_whole(judges) or judges < 2 or judges > 100:
        return {"error": "The judge count must be a whole number from two to one hundred."}
    if not _is_whole(scores) or scores < 0 or scores > 100000:
        return {"error": "The score count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(novel) or novel < 0 or novel > 1000:
        return {"error": "The novel count must be a whole number from zero to one thousand."}
    scores_per_work = _r5(inp.get("scores") / inp.get("works") if inp.get("works") > 0 else 0)
    judges_per_work = _r5(inp.get("judges") / inp.get("works") if inp.get("works") > 0 else 0)
    novel_per_work = _r5(inp.get("novel") / inp.get("works") if inp.get("works") > 0 else 0)
    total_marks = _r5(inp.get("scores") + inp.get("novel"))
    return {"works": works, "judges": judges, "scores": scores, "novel": novel, "scores_per_work": scores_per_work, "judges_per_work": judges_per_work, "novel_per_work": novel_per_work, "total_marks": total_marks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('works'))}, {_fmt(inp.get('judges'))}, {_fmt(inp.get('scores'))}, and {_fmt(inp.get('novel'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scores per work is {_fmt(res['scores_per_work'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scores per work are the scores over the works, which is {_fmt(res['scores_per_work'])}." , f"The judges per work are the judges over the works, which is {_fmt(res['judges_per_work'])}." , f"The novel per work are the novel pieces over the works, which is {_fmt(res['novel_per_work'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the scores per work times the works gives {_fmt(_r5(res['scores_per_work'] * (inp.get('works'))))} which is the score count." 
def alt_agrees(inp, res):
    return abs(_r5(res['scores_per_work'] * (inp.get('works'))) - (inp.get('scores'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scores per work {_fmt(res['scores_per_work'])}", f"judges per work {_fmt(res['judges_per_work'])}", f"novel per work {_fmt(res['novel_per_work'])}", f"total marks {_fmt(res['total_marks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'works': rng.randrange(2, 1001), 'judges': rng.randrange(2, 101), 'scores': rng.randrange(0, 100001), 'novel': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["scores_per_work"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a scores per work above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'works': 10, 'judges': 20, 'scores': 1000, 'novel': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


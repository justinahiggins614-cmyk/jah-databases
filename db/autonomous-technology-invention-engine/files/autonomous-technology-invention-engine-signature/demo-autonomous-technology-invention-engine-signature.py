"""Demo program for the Autonomous Technology Invention Engine Database (autonomous-technology-invention-engine-signature).
Run: python3 demo-autonomous-technology-invention-engine-signature.py
The calculator computes from the numbers given.
"""
# autonomous-technology-invention-engine-signature record 1: What An Autonomous Technology Invention Engine Is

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
    systems = inp.get("systems")
    ideas = inp.get("ideas")
    prototypes = inp.get("prototypes")
    patents = inp.get("patents")
    if not _is_whole(systems) or systems < 2 or systems > 100:
        return {"error": "The system count must be a whole number from two to one hundred."}
    if not _is_whole(ideas) or ideas < 2 or ideas > 100000:
        return {"error": "The idea count must be a whole number from two to one hundred thousand."}
    if not _is_whole(prototypes) or prototypes < 0 or prototypes > 10000:
        return {"error": "The prototype count must be a whole number from zero to ten thousand."}
    if not _is_whole(patents) or patents < 0 or patents > 1000:
        return {"error": "The patent count must be a whole number from zero to one thousand."}
    ideas_per_system = _r5(inp.get("ideas") / inp.get("systems") if inp.get("systems") > 0 else 0)
    prototypes_per_idea = _r5(inp.get("prototypes") / inp.get("ideas") if inp.get("ideas") > 0 else 0)
    patent_rate = _r5(inp.get("patents") / inp.get("prototypes") * 100 if inp.get("prototypes") > 0 else 0)
    total_work = _r5(inp.get("systems") + inp.get("ideas"))
    return {"systems": systems, "ideas": ideas, "prototypes": prototypes, "patents": patents, "ideas_per_system": ideas_per_system, "prototypes_per_idea": prototypes_per_idea, "patent_rate": patent_rate, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('systems'))}, {_fmt(inp.get('ideas'))}, {_fmt(inp.get('prototypes'))}, and {_fmt(inp.get('patents'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ideas per system is {_fmt(res['ideas_per_system'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ideas per system are the ideas over the systems, which is {_fmt(res['ideas_per_system'])}." , f"The prototypes per idea are the prototypes over the ideas, which is {_fmt(res['prototypes_per_idea'])}." , f"The patent rate is the patents over the prototypes, times one hundred, which is {_fmt(res['patent_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the ideas per system times the systems gives {_fmt(_r5(res['ideas_per_system'] * (inp.get('systems'))))} which is the idea count." 
def alt_agrees(inp, res):
    return abs(_r5(res['ideas_per_system'] * (inp.get('systems'))) - (inp.get('ideas'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ideas per system {_fmt(res['ideas_per_system'])}", f"prototypes per idea {_fmt(res['prototypes_per_idea'])}", f"patent rate {_fmt(res['patent_rate'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'systems': rng.randrange(2, 101), 'ideas': rng.randrange(2, 100001), 'prototypes': rng.randrange(0, 10001), 'patents': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["ideas_per_system"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a ideas per system above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'systems': 10, 'ideas': 10000, 'prototypes': 1000, 'patents': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


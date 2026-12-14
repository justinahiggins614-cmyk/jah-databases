"""Demo program for the Item Response Theory Calculator Database (item-response-theory-calculator-signature).
Run: python3 demo-item-response-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# item-response-theory-calculator-signature record 1: What A Item Response Theory Calculator Is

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
    ability_theta = inp.get("ability_theta")
    difficulty = inp.get("difficulty")
    discrimination = inp.get("discrimination")
    if not _is_num(ability_theta) or ability_theta < -4 or ability_theta > 4:
        return {"error": "The ability must be a number from minus four to four."}
    if not _is_num(difficulty) or difficulty < -4 or difficulty > 4:
        return {"error": "The difficulty must be a number from minus four to four."}
    if not _is_num(discrimination) or discrimination < 0.1 or discrimination > 3:
        return {"error": "The discrimination must be a number from one tenth to three."}
    _praw = 1 / (1 + math.exp(-discrimination * (ability_theta - difficulty)))
    probability = _r5(_praw)
    information = _r5(discrimination * discrimination * _praw * (1 - _praw))
    odds = _r5(_praw / (1 - _praw))
    logit = _r5(discrimination * (ability_theta - difficulty))
    return {"ability_theta": ability_theta, "difficulty": difficulty, "discrimination": discrimination, "probability": probability, "information": information, "odds": odds, "logit": logit}
def _inputs_phrase(inp):
    return f"an item of difficulty {_fmt(inp.get('difficulty'))} and discrimination {_fmt(inp.get('discrimination'))} answered by ability {_fmt(inp.get('ability_theta'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The chance is one over one plus e to the power of minus {_fmt(inp.get('discrimination'))} times the ability minus the difficulty, which is {_fmt(res['probability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The chance is one over one plus e to the power of minus the discrimination times the ability minus the difficulty, which is {_fmt(res['probability'])}." , f"The information is the discrimination squared times the chance times one minus the chance, which is {_fmt(res['information'])}." , f"The odds is the chance over one minus the chance, which is {_fmt(res['odds'])}." ]
def alt_line(inp, res):
    return f"Check the logit the other way: the discrimination times the ability minus the difficulty is {_fmt(_r5(res['discrimination'] * (res['ability_theta'] - res['difficulty'])))}, which is the logit." 
def alt_agrees(inp, res):
    return abs(_r5(res["discrimination"] * (res["ability_theta"] - res["difficulty"])) - res["logit"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"chance {_fmt(res['probability'])}", f"information {_fmt(res['information'])}", f"odds {_fmt(res['odds'])}", f"logit {_fmt(res['logit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "ability_theta": rng.randrange(-400, 401) / 100.0,
        "difficulty": rng.randrange(-400, 401) / 100.0,
        "discrimination": rng.randrange(10, 301) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["probability"] > 0.5:
            over += 1
    return f'100 seeded item response theory calculators: {over} with a chance over one half and {100 - over} at or under it.'

inputs = {'ability_theta': 1, 'difficulty': 0, 'discrimination': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Veterinary Pharmacology Calculator Database (veterinary-pharmacology-calculator-signature).
Run: python3 demo-veterinary-pharmacology-calculator-signature.py
The calculator computes from the numbers given.
"""
# veterinary-pharmacology-calculator-signature record 1: What A Veterinary Pharmacology Calculator Is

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
    conc = inp.get("concentration")
    vol = inp.get("volume")
    half = inp.get("half_life")
    if not _is_num(conc) or conc < 0.1 or conc > 500:
        return {"error": "The concentration must be a number from one tenth to five hundred."}
    if not _is_num(vol) or vol < 0.1 or vol > 1000:
        return {"error": "The volume must be a number from one tenth to one thousand."}
    if not _is_num(half) or half < 0.5 or half > 72:
        return {"error": "The half-life must be a number from one half to seventy-two."}
    total = _r5(conc * vol)
    remain = _r5(total * 0.5 ** (24 / half))
    per_day = _r5(24 / half)
    clear = _r5(0.693 / half)
    return {"concentration": conc, "volume": vol, "half_life": half,
            "total_drug": total, "remaining_drug": remain,
            "doses_per_day": per_day, "clearance": clear}
def _inputs_phrase(inp):
    return f"a preparation at {_fmt(inp.get('concentration'))} milligrams per millilitre with {_fmt(inp.get('volume'))} millilitres and half-life {_fmt(inp.get('half_life'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total drug is {_fmt(inp.get('concentration'))} times {_fmt(inp.get('volume'))}, which is {_fmt(res['total_drug'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total drug is {_fmt(inp.get('concentration'))} times {_fmt(inp.get('volume'))}, which is {_fmt(res['total_drug'])}." , f"The remaining drug is {_fmt(res['total_drug'])} times one half to the twenty-four over {_fmt(inp.get('half_life'))}, which is {_fmt(res['remaining_drug'])}." , f"The doses per day are twenty-four over {_fmt(inp.get('half_life'))}, which is {_fmt(res['doses_per_day'])}." ]
def alt_line(inp, res):
    return f"Check the doses per day the other way: the doses per day times the half-life is {_fmt(_r5(res['doses_per_day'] * res['half_life']))}, which is close to twenty-four." 
def alt_agrees(inp, res):
    return abs(24 - res["doses_per_day"] * res["half_life"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total drug {_fmt(res['total_drug'])}", f"remaining drug {_fmt(res['remaining_drug'])}", f"doses per day {_fmt(res['doses_per_day'])}", f"clearance {_fmt(res['clearance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"concentration": rng.randrange(10, 50001) / 100, "volume": rng.randrange(10, 100001) / 100, "half_life": rng.randrange(50, 7201) / 100}
        res = calc_compute(inp)
        if res["total_drug"] > 10000:
            over += 1
    return f'100 seeded veterinary pharmacology calculators: {over} over ten thousand milligrams of drug and {100 - over} at or under ten thousand milligrams of drug.'

inputs = {'concentration': 50, 'volume': 10, 'half_life': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Mining Engineering Calculator Database (mining-engineering-calculator-signature).
Run: python3 demo-mining-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# mining-engineering-calculator-signature record 1: What A Mining Engineering Calculator Is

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
    ore = inp.get("ore")
    grade = inp.get("grade")
    rec = inp.get("recovery")
    if not _is_whole(ore) or ore < 1000 or ore > 10000000:
        return {"error": "The ore must be a whole number from one thousand to ten million."}
    if not _is_num(grade) or grade < 0.1 or grade > 10:
        return {"error": "The grade must be a number from one tenth to ten."}
    if not _is_num(rec) or rec < 0.2 or rec > 0.98:
        return {"error": "The recovery must be a number from two tenths to ninety-eight hundredths."}
    metal = _r5(ore * grade / 100)
    recovered = _r5(metal * rec)
    waste = _r5(ore - metal)
    value = _r5(recovered / ore * 100)
    return {"ore": ore, "grade": grade, "recovery": rec,
            "metal": metal, "recovered_metal": recovered,
            "waste": waste, "recovery_value": value}
def _inputs_phrase(inp):
    return f"a mine with {_fmt(inp.get('ore'))} tonnes of ore at grade {_fmt(inp.get('grade'))} percent and recovery {_fmt(inp.get('recovery'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The metal is {_fmt(inp.get('ore'))} times {_fmt(inp.get('grade'))} over one hundred, which is {_fmt(res['metal'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The metal is {_fmt(inp.get('ore'))} times {_fmt(inp.get('grade'))} over one hundred, which is {_fmt(res['metal'])}." , f"The recovered metal is {_fmt(res['metal'])} times {_fmt(inp.get('recovery'))}, which is {_fmt(res['recovered_metal'])}." , f"The waste is {_fmt(inp.get('ore'))} minus {_fmt(res['metal'])}, which is {_fmt(res['waste'])}." ]
def alt_line(inp, res):
    return f"Check the ore the other way: the metal plus the waste is {_fmt(_r5(res['metal'] + res['waste']))}, which is close to the ore." 
def alt_agrees(inp, res):
    return abs(res["ore"] - (res["metal"] + res["waste"])) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"metal {_fmt(res['metal'])}", f"recovered metal {_fmt(res['recovered_metal'])}", f"waste {_fmt(res['waste'])}", f"recovery value {_fmt(res['recovery_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"ore": rng.randrange(1000, 10000001), "grade": rng.randrange(10, 1001) / 100, "recovery": rng.randrange(20, 99) / 100}
        res = calc_compute(inp)
        if res["recovered_metal"] > 10000:
            over += 1
    return f'100 seeded mining engineering calculators: {over} over ten thousand tonnes of recovered metal and {100 - over} at or under ten thousand tonnes of recovered metal.'

inputs = {'ore': 100000, 'grade': 2, 'recovery': 0.48}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


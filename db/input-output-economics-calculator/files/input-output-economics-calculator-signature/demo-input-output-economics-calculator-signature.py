"""Demo program for the Input-Output Economics Calculator Database (input-output-economics-calculator-signature).
Run: python3 demo-input-output-economics-calculator-signature.py
The calculator computes from the numbers given.
"""
# input-output-economics-calculator-signature record 1: What An Input-Output Economics Calculator Is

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
    sectors = inp.get('sectors')
    if not _is_whole(sectors) or sectors < 2 or sectors > 100:
        return {"error": 'The sectors must be a whole number from two to one hundred.'}
    output = inp.get('output')
    if not _is_num(output) or output < 0.1 or output > 100000:
        return {"error": 'The output must be a number from one tenth to one hundred thousand.'}
    coefficient = inp.get('coefficient')
    if not _is_num(coefficient) or coefficient < 0.01 or coefficient > 0.99:
        return {"error": 'The coefficient must be a number from one hundredth to ninety-nine hundredths.'}
    leo = _r5(1 / (1 - coefficient))
    total = _r5(output * leo)
    inter = _r5(output * coefficient)
    va = _r5(output * (1 - coefficient))
    return {"sectors": int(sectors), "output": output,
            "coefficient": coefficient, "leontief": leo,
            "total_output": total, "intermediate": inter,
            "value_added": va}
def _inputs_phrase(inp):
    return f"an input-output economics of {_fmt(inp.get('sectors'))} sectors, output {_fmt(inp.get('output'))}, and coefficient {_fmt(inp.get('coefficient'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The leontief multiplier is one over one minus {_fmt(inp.get('coefficient'))}, which is {_fmt(res['leontief'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The leontief multiplier is one over one minus {_fmt(inp.get('coefficient'))}, which is {_fmt(res['leontief'])}." , f"The total output is {_fmt(inp.get('output'))} times the multiplier, which is {_fmt(res['total_output'])}." , f"The value added is {_fmt(inp.get('output'))} times one minus {_fmt(inp.get('coefficient'))}, which is {_fmt(res['value_added'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the intermediate plus the value added is {_fmt(_r5(res['intermediate'] + res['value_added']))}, which is the output." 
def alt_agrees(inp, res):
    return abs((res["intermediate"] + res["value_added"]) - res["output"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"leontief multiplier {_fmt(res['leontief'])}", f"total output {_fmt(res['total_output'])}", f"intermediate {_fmt(res['intermediate'])}", f"value added {_fmt(res['value_added'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sectors = rng.randrange(2, 101)
        output = rng.randrange(10, 10000001) / 100
        coefficient = rng.randrange(1, 100) / 100
        r = calc_compute(dict(sectors=sectors, output=output, coefficient=coefficient))
        if r.get('leontief', 0) > 1.04167:
            over += 1
    return f'100 seeded input-Output Economics Calculators: {over} with a leontief multiplier over {_fmt(1.04167)} and {100 - over} at or under it.'

inputs = {'sectors': 4, 'output': 1000, 'coefficient': 0.04}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


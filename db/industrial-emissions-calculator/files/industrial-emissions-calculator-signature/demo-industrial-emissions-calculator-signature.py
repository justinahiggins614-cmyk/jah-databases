"""Demo program for the Industrial Emissions Calculator Database (industrial-emissions-calculator-signature).
Run: python3 demo-industrial-emissions-calculator-signature.py
The calculator computes from the numbers given.
"""
# industrial-emissions-calculator-signature record 1: What An Industrial Emissions Calculator Is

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
    pd = inp.get("production")
    fc = inp.get("factor")
    hr = inp.get("hours")
    ab = inp.get("abatement")
    if not _is_num(pd) or pd < 0 or pd > 100000:
        return {"error": "The production must be a number from zero to one hundred thousand."}
    if not _is_num(fc) or fc < 0 or fc > 1000:
        return {"error": "The emission factor must be a number from zero to one thousand."}
    if not _is_num(hr) or hr < 0 or hr > 8760:
        return {"error": "The operating hours must be a number from zero to eight thousand seven hundred and sixty."}
    if not _is_num(ab) or ab < 0 or ab > 200:
        return {"error": "The abatement must be a number from zero to two hundred."}
    gross = _r5(pd * fc)
    net = _r5(gross * (1 - ab / 100))
    hourly = _r5(net / hr) if hr > 0 else 0
    return {"production": pd, "factor": fc, "hours": hr, "abatement": ab,
            "gross": gross, "net": net, "hourly": hourly}
def _inputs_phrase(inp):
    return f"a production of {_fmt(inp.get('production'))}, an emission factor of {_fmt(inp.get('factor'))}, operating hours of {_fmt(inp.get('hours'))}, and an abatement of {_fmt(inp.get('abatement'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gross emissions are the production times the emission factor, which is {_fmt(res['gross'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gross emissions are the production times the emission factor, which is {_fmt(res['gross'])}." , f"The net emissions are the gross emissions times one less the abatement over one hundred, which is {_fmt(res['net'])}." , f"The hourly rate is the net emissions over the operating hours, which is {_fmt(res['hourly'])}." ]
def alt_line(inp, res):
    return f"Check the net emissions the other way: the gross emissions times one less the abatement over one hundred is {_fmt(_r5(res['gross'] * (1 - inp.get('abatement') / 100)))}, which is the net emissions." 
def alt_agrees(inp, res):
    return abs(res["net"] - _r5(res["gross"] * (1 - inp["abatement"] / 100))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gross emissions {_fmt(res['gross'])}", f"net emissions {_fmt(res['net'])}", f"hourly rate {_fmt(res['hourly'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'production': 10000, 'factor': 50, 'hours': 4000, 'abatement': 80}
    ref = calc_compute(tb)['gross']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'production': round(rng.uniform(0, 100000), 2), 'factor': round(rng.uniform(0, 1000), 2), 'hours': round(rng.uniform(0, 8760), 2), 'abatement': round(rng.uniform(0, 200), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['gross'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a gross emissions above the textbook set and {100 - over} give one at or below it.'

inputs = {'production': 10000, 'factor': 50, 'hours': 4000, 'abatement': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


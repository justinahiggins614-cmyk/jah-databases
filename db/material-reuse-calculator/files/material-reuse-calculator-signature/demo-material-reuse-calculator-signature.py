"""Demo program for the Material Reuse Calculator Database (material-reuse-calculator-signature).
Run: python3 demo-material-reuse-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-reuse-calculator-signature record 1: What A Material Reuse Calculator Is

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
    sc = inp.get("scrap")
    rt = inp.get("rate")
    vp = inp.get("virgin_price")
    rp = inp.get("reused_price")
    if not _is_num(sc) or sc < 0 or sc > 100000:
        return {"error": "The scrap mass must be a number from zero to one hundred thousand."}
    if not _is_num(rt) or rt < 0 or rt > 200:
        return {"error": "The reuse rate must be a number from zero to two hundred."}
    if not _is_num(vp) or vp < 0 or vp > 1000:
        return {"error": "The virgin price must be a number from zero to one thousand."}
    if not _is_num(rp) or rp < 0 or rp > 1000:
        return {"error": "The reused price must be a number from zero to one thousand."}
    reused = _r5(sc * rt / 100)
    savings = _r5(reused * (vp - rp))
    value = _r5(reused * rp)
    return {"scrap": sc, "rate": rt, "virgin_price": vp, "reused_price": rp,
            "reused": reused, "savings": savings, "value": value}
def _inputs_phrase(inp):
    return f"a scrap mass of {_fmt(inp.get('scrap'))}, a reuse rate of {_fmt(inp.get('rate'))}, a virgin price of {_fmt(inp.get('virgin_price'))}, and a reused price of {_fmt(inp.get('reused_price'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reused mass is the scrap mass times the reuse rate over one hundred, which is {_fmt(res['reused'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reused mass is the scrap mass times the reuse rate over one hundred, which is {_fmt(res['reused'])}." , f"The savings are the reused mass times the virgin price less the reused price, which is {_fmt(res['savings'])}." , f"The reuse value is the reused mass times the reused price, which is {_fmt(res['value'])}." ]
def alt_line(inp, res):
    return f"Check the savings the other way: the reused mass times the virgin price less the reused price is {_fmt(_r5(res['reused'] * (inp.get('virgin_price') - inp.get('reused_price'))))}, which is the savings." 
def alt_agrees(inp, res):
    return abs(res["savings"] - _r5(res["reused"] * (inp["virgin_price"] - inp["reused_price"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reused mass {_fmt(res['reused'])}", f"savings {_fmt(res['savings'])}", f"reuse value {_fmt(res['value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'scrap': 5000, 'rate': 60, 'virgin_price': 2, 'reused_price': 1}
    ref = calc_compute(tb)['reused']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'scrap': round(rng.uniform(0, 100000), 2), 'rate': round(rng.uniform(0, 200), 2), 'virgin_price': round(rng.uniform(0, 1000), 2), 'reused_price': round(rng.uniform(0, 1000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['reused'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a reused mass above the textbook set and {100 - over} give one at or below it.'

inputs = {'scrap': 5000, 'rate': 60, 'virgin_price': 2, 'reused_price': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


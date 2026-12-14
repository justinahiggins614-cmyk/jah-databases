"""Demo program for the Aircraft Center of Gravity Calculator Database (aircraft-center-of-gravity-calculator-signature).
Run: python3 demo-aircraft-center-of-gravity-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-center-of-gravity-calculator-signature record 1: What An Aircraft Center of Gravity Calculator Is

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
    ew = inp.get("empty_wt")
    ea = inp.get("empty_arm")
    pl = inp.get("payload")
    pa = inp.get("payload_arm")
    if not _is_num(ew) or ew < 0 or ew > 100000:
        return {"error": "The empty weight must be a number from zero to one hundred thousand."}
    if not _is_num(ea) or ea < 0 or ea > 10:
        return {"error": "The empty arm must be a number from zero to ten."}
    if not _is_num(pl) or pl < 0 or pl > 50000:
        return {"error": "The payload must be a number from zero to fifty thousand."}
    if not _is_num(pa) or pa < 0 or pa > 20:
        return {"error": "The payload arm must be a number from zero to twenty."}
    total_wt = _r5(ew + pl)
    moment = _r5(ew * ea + pl * pa)
    cg = _r5(moment / total_wt) if total_wt > 0 else 0
    return {"empty_wt": ew, "empty_arm": ea, "payload": pl, "payload_arm": pa,
            "total_wt": total_wt, "moment": moment, "cg": cg}
def _inputs_phrase(inp):
    return f"an empty weight of {_fmt(inp.get('empty_wt'))} at an arm of {_fmt(inp.get('empty_arm'))}, and a payload of {_fmt(inp.get('payload'))} at an arm of {_fmt(inp.get('payload_arm'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total weight is the empty weight plus the payload, which is {_fmt(res['total_wt'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total weight is the empty weight plus the payload, which is {_fmt(res['total_wt'])}." , f"The total moment is the empty weight times its arm plus the payload times its arm, which is {_fmt(res['moment'])}." , f"The centre of gravity is the total moment over the total weight, which is {_fmt(res['cg'])}." ]
def alt_line(inp, res):
    return f"Check the total moment the other way: the empty weight times its arm plus the payload times its arm is {_fmt(_r5(inp.get('empty_wt') * inp.get('empty_arm') + inp.get('payload') * inp.get('payload_arm')))}, which is the total moment." 
def alt_agrees(inp, res):
    return abs(res["moment"] - _r5(inp["empty_wt"] * inp["empty_arm"] + inp["payload"] * inp["payload_arm"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total weight {_fmt(res['total_wt'])}", f"total moment {_fmt(res['moment'])}", f"centre of gravity {_fmt(res['cg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'empty_wt': 50000, 'empty_arm': 5, 'payload': 10000, 'payload_arm': 7}
    ref = calc_compute(tb)['total_wt']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'empty_wt': round(rng.uniform(0, 100000), 2), 'empty_arm': round(rng.uniform(0, 10), 2), 'payload': round(rng.uniform(0, 50000), 2), 'payload_arm': round(rng.uniform(0, 20), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['total_wt'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a total weight above the textbook set and {100 - over} give one at or below it.'

inputs = {'empty_wt': 50000, 'empty_arm': 5, 'payload': 10000, 'payload_arm': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Atmospheric Radiation Calculator Database (atmospheric-radiation-calculator-signature).
Run: python3 demo-atmospheric-radiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# atmospheric-radiation-calculator-signature record 1: What A Atmospheric Radiation Calculator Is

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
    s = inp.get("solar_constant_w_m2")
    alb = inp.get("albedo")
    em = inp.get("emissivity")
    if not _is_num(s) or s <= 0 or s > 2000:
        return {"error": "The solar constant must be a number greater than zero and no more than two thousand."}
    if not _is_num(alb) or alb < 0 or alb > 1:
        return {"error": "The albedo must be a number from zero to one."}
    if not _is_num(em) or em < 0 or em > 1:
        return {"error": "The emissivity must be a number from zero to one."}
    inc = _r5(s / 4)
    absorbed = _r5(inc * (1 - alb))
    out = _r5(absorbed * em)
    net = _r5(absorbed - out)
    return {"solar_constant_w_m2": s, "albedo": alb, "emissivity": em,
            "incoming_w_m2": inc, "absorbed_w_m2": absorbed,
            "outgoing_w_m2": out, "net_w_m2": net}
def _inputs_phrase(inp):
    return f"sunlight of {_fmt(inp.get('solar_constant_w_m2'))} watts, albedo {_fmt(inp.get('albedo'))}, emissivity {_fmt(inp.get('emissivity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The incoming is {_fmt(inp.get('solar_constant_w_m2'))} over four, which is {_fmt(res['incoming_w_m2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The incoming is {_fmt(inp.get('solar_constant_w_m2'))} over four, which is {_fmt(res['incoming_w_m2'])}." , f"The absorbed is {_fmt(res['incoming_w_m2'])} times one minus {_fmt(inp.get('albedo'))}, which is {_fmt(res['absorbed_w_m2'])}." , f"The outgoing is {_fmt(res['absorbed_w_m2'])} times {_fmt(inp.get('emissivity'))}, which is {_fmt(res['outgoing_w_m2'])}." ]
def alt_line(inp, res):
    return f"Check the net the other way: the absorbed minus the outgoing is {_fmt(_r5(res['absorbed_w_m2'] - res['outgoing_w_m2']))}, which is the net." 
def alt_agrees(inp, res):
    return abs(res["absorbed_w_m2"] - res["outgoing_w_m2"] - res["net_w_m2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"incoming {_fmt(res['incoming_w_m2'])}", f"absorbed {_fmt(res['absorbed_w_m2'])}", f"outgoing {_fmt(res['outgoing_w_m2'])}", f"net {_fmt(res['net_w_m2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 200001) / 100
        alb = rng.randrange(0, 101) / 100
        if s / 4 * (1 - alb) > 100:
            over += 1
    return f'100 seeded skies: {over} with absorbed light over one hundred and {100 - over} at or under it.'

inputs = {'solar_constant_w_m2': 680, 'albedo': 0.3, 'emissivity': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


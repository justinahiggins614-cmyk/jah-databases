"""Demo program for the Power Grid Load Flow Calculator Database (power-grid-load-flow-calculator-signature).
Run: python3 demo-power-grid-load-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-grid-load-flow-calculator-signature record 1: What A Power Grid Load Flow Calculator Is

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
    p_mw = inp.get("p_mw")
    q_mvar = inp.get("q_mvar")
    v_kv = inp.get("v_kv")
    if not _is_num(p_mw) or p_mw <= 0 or p_mw > 10000:
        return {"error": "The real power must be a number greater than zero and no more than ten thousand."}
    if not _is_num(q_mvar) or q_mvar < 0 or q_mvar > 10000:
        return {"error": "The reactive power must be a number from zero to ten thousand."}
    if not _is_num(v_kv) or v_kv <= 0 or v_kv > 1000:
        return {"error": "The voltage must be a number greater than zero and no more than one thousand."}
    s_mva = _r5(math.sqrt(p_mw * p_mw + q_mvar * q_mvar))
    pf = _r5(p_mw / s_mva)
    current_a = _r5(s_mva * 1000 / (math.sqrt(3) * v_kv))
    angle_deg = _r5(math.degrees(math.atan(q_mvar / p_mw)))
    return {"p_mw": p_mw, "q_mvar": q_mvar, "v_kv": v_kv, "s_mva": s_mva, "pf": pf, "current_a": current_a, "angle_deg": angle_deg}
def _inputs_phrase(inp):
    return f"a power grid load flow with {_fmt(inp.get('p_mw'))} megawatts, {_fmt(inp.get('q_mvar'))} megavolt-amperes reactive and {_fmt(inp.get('v_kv'))} kilovolts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The apparent power is the square root of real power squared plus reactive power squared, which is {_fmt(res['s_mva'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The apparent power is the square root of real power squared plus reactive power squared, which is {_fmt(res['s_mva'])}" , f"The power factor is the real power over the apparent power, which is {_fmt(res['pf'])}" , f"The current is the apparent power times a thousand over root three times the voltage, which is {_fmt(res['current_a'])}" ]
def alt_line(inp, res):
    return f"Check the power factor the other way: the real power over the apparent power is {_fmt(_r5(res['p_mw'] / res['s_mva']))}, which is the power factor." 
def alt_agrees(inp, res):
    return abs(res["pf"] - res["p_mw"] / res["s_mva"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"apparent power {_fmt(res['s_mva'])}", f"power factor {_fmt(res['pf'])}", f"current {_fmt(res['current_a'])}", f"angle {_fmt(res['angle_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['p_mw'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['q_mvar'] = rng.randrange(int(0 * 100), int(10000 * 100) + 1) / 100.0
        d['v_kv'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['s_mva'] > 111.8034:
            over += 1
    return f'100 seeded power grid load flow: {over} with apparent power over {_fmt(111.8034)} and {100 - over} at or under it.'

inputs = {'p_mw': 100, 'q_mvar': 50, 'v_kv': 110}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


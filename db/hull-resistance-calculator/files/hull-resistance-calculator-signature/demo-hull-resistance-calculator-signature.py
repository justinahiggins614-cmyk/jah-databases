"""Demo program for the Hull Resistance Calculator Database (hull-resistance-calculator-signature).
Run: python3 demo-hull-resistance-calculator-signature.py
The calculator computes from the numbers given.
"""
# hull-resistance-calculator-signature record 1: What A Hull Resistance Calculator Is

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
    v = inp.get("speed_m_s")
    L = inp.get("length_m")
    area = inp.get("wetted_area_m2")
    cf = inp.get("friction_coeff")
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    if not _is_num(L) or L < 1 or L > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_num(area) or area < 1 or area > 100000:
        return {"error": "The wetted area must be a number from one to one hundred thousand."}
    if not _is_num(cf) or cf < 0.001 or cf > 0.01:
        return {"error": "The friction coefficient must be a number from one thousandth to one hundredth."}
    friction = _r5(0.5 * 1025 * area * cf * v * v)
    total = _r5(friction * 1.4)
    power = _r5(total * v / 1000)
    froude = _r5(v / math.sqrt(9.81 * L))
    return {"speed_m_s": v, "length_m": L, "wetted_area_m2": area, "friction_coeff": cf,
            "friction_newtons": friction, "total_newtons": total, "power_kw": power,
            "froude_number": froude}
def _inputs_phrase(inp):
    return f"a hull {_fmt(inp.get('length_m'))} long moving at {_fmt(inp.get('speed_m_s'))} over {_fmt(inp.get('wetted_area_m2'))} of wetted area with a friction coefficient of {_fmt(inp.get('friction_coeff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The friction is one half times one thousand twenty-five times the wetted area times the friction coefficient times the speed squared, which is {_fmt(res['friction_newtons'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The friction is one half times one thousand twenty-five times {_fmt(inp.get('wetted_area_m2'))} times {_fmt(inp.get('friction_coeff'))} times {_fmt(inp.get('speed_m_s'))} squared, which is {_fmt(res['friction_newtons'])}." , f"The total is {_fmt(res['friction_newtons'])} times one and four tenths, which is {_fmt(res['total_newtons'])}." , f"The power is {_fmt(res['total_newtons'])} times {_fmt(inp.get('speed_m_s'))} over one thousand, which is {_fmt(res['power_kw'])}." ]
def alt_line(inp, res):
    return f"Check the Froude number the other way: the speed over the root of nine and eighty-one hundredths times the length is {_fmt(_r5(inp.get('speed_m_s') / math.sqrt(9.81 * inp.get('length_m'))))}, which is the Froude number." 
def alt_agrees(inp, res):
    return abs(res["froude_number"] - inp["speed_m_s"] / math.sqrt(9.81 * inp["length_m"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"friction {_fmt(res['friction_newtons'])}", f"total resistance {_fmt(res['total_newtons'])}", f"power {_fmt(res['power_kw'])}", f"Froude number {_fmt(res['froude_number'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(0, 301) / 10
        a = rng.randrange(1, 100001) / 10
        cf = rng.randrange(1, 11) / 1000
        if 0.5 * 1025 * a * cf * v * v * 1.4 > 100000:
            over += 1
    return f'100 seeded hulls: {over} with a total resistance over one hundred thousand and {100 - over} at or under it.'

inputs = {'speed_m_s': 10, 'length_m': 100, 'wetted_area_m2': 2000, 'friction_coeff': 0.003}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


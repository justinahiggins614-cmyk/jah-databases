"""Demo program for the Vapor Liquid Equilibrium Calculator Database (vapor-liquid-equilibrium-calculator-signature).
Run: python3 demo-vapor-liquid-equilibrium-calculator-signature.py
The calculator computes from the numbers given.
"""
# vapor-liquid-equilibrium-calculator-signature record 1: What A Vapor Liquid Equilibrium Calculator Is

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
    A = inp.get("antoine_a")
    B = inp.get("antoine_b")
    C = inp.get("antoine_c")
    T = inp.get("temperature_c")
    x = inp.get("mole_fraction")
    P = inp.get("total_pressure")
    if not _is_num(A) or A < 1 or A > 10:
        return {"error": "The first Antoine constant must be a number from one to ten."}
    if not _is_num(B) or B < 100 or B > 2000:
        return {"error": "The second Antoine constant must be a number from one hundred to two thousand."}
    if not _is_num(C) or C < 10 or C > 500:
        return {"error": "The third Antoine constant must be a number from ten to five hundred."}
    if not _is_num(T) or T < 1 or T > 200:
        return {"error": "The temperature must be a number from one to two hundred."}
    if not _is_num(x) or x < 0.01 or x > 0.99:
        return {"error": "The mole fraction must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(P) or P < 0.1 or P > 10:
        return {"error": "The total pressure must be a number from one tenth to ten."}
    pstar = _r5(10 ** (A - B / (C + T)))
    y = _r5(x * pstar / P)
    partial = _r5(x * pstar)
    ratio = _r5(pstar / P)
    return {"antoine_a": A, "antoine_b": B, "antoine_c": C,
            "temperature_c": T, "mole_fraction": x, "total_pressure": P,
            "vapor_pressure": pstar, "vapor_mole_fraction": y,
            "partial_pressure": partial, "saturation_ratio": ratio}
def _inputs_phrase(inp):
    return f"Antoine constants of {_fmt(inp.get('antoine_a'))}, {_fmt(inp.get('antoine_b'))}, and {_fmt(inp.get('antoine_c'))}, a temperature of {_fmt(inp.get('temperature_c'))} degrees, a liquid mole fraction of {_fmt(inp.get('mole_fraction'))}, and a total pressure of {_fmt(inp.get('total_pressure'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The vapor pressure is {_fmt(res['vapor_pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The vapor pressure is ten to the first Antoine constant minus the second over the third plus the temperature, which is {_fmt(res['vapor_pressure'])}." , f"The vapor mole fraction is the liquid mole fraction times the vapor pressure over the total pressure, which is {_fmt(res['vapor_mole_fraction'])}." , f"The partial pressure is {_fmt(res['partial_pressure'])}, and the saturation ratio is {_fmt(res['saturation_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the partial pressure the other way: the liquid mole fraction times the vapor pressure is {_fmt(_r5(inp.get('mole_fraction') * res['vapor_pressure']))}, which is the partial pressure." 
def alt_agrees(inp, res):
    return abs(res["partial_pressure"] - inp.get("mole_fraction") * res["vapor_pressure"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"vapor pressure {_fmt(res['vapor_pressure'])}", f"vapor mole fraction {_fmt(res['vapor_mole_fraction'])}", f"partial pressure {_fmt(res['partial_pressure'])}", f"saturation ratio {_fmt(res['saturation_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        A = rng.randrange(10, 101) / 10
        B = rng.randrange(100, 2001)
        C = rng.randrange(10, 501)
        T = rng.randrange(1, 201)
        pstar = 10 ** (A - B / (C + T))
        if pstar > 1:
            over += 1
    return f'100 seeded vapors: {over} have a vapor pressure above one and {100 - over} have one or less.'

inputs = {'antoine_a': 4, 'antoine_b': 1000, 'antoine_c': 200, 'temperature_c': 50, 'mole_fraction': 0.4, 'total_pressure': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Bridge Design Calculator Database (bridge-design-calculator-signature).
Run: python3 demo-bridge-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# bridge-design-calculator-signature record 1: What A Bridge Design Calculator Is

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
    L = inp.get("span_ft")
    w = inp.get("load_kips_per_ft")
    E = inp.get("modulus_ksi")
    I = inp.get("inertia_in4")
    if not _is_num(L) or L < 10 or L > 500:
        return {"error": "The span must be a number from ten to five hundred."}
    if not _is_num(w) or w < 0.1 or w > 10:
        return {"error": "The load must be a number from one tenth to ten."}
    if not _is_num(E) or E < 1000 or E > 30000:
        return {"error": "The modulus must be a number from one thousand to thirty thousand."}
    if not _is_num(I) or I < 100 or I > 100000:
        return {"error": "The inertia must be a number from one hundred to one hundred thousand."}
    m = _r5(w * L * L / 8)
    v = _r5(w * L / 2)
    d = _r5(22.5 * w * L ** 4 / (E * I))
    ratio = _r5(L * 12 / d)
    return {"span_ft": L, "load_kips_per_ft": w, "modulus_ksi": E, "inertia_in4": I,
            "moment_kip_ft": m, "shear_kips": v, "deflection_in": d, "span_ratio": ratio}
def _inputs_phrase(inp):
    return f"a span of {_fmt(inp.get('span_ft'))} feet, a load of {_fmt(inp.get('load_kips_per_ft'))} kips per foot, a modulus of {_fmt(inp.get('modulus_ksi'))} ksi, and an inertia of {_fmt(inp.get('inertia_in4'))} inches to the fourth" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The moment is {_fmt(res['moment_kip_ft'])} kip feet." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The moment is the load times the span squared over eight, which is {_fmt(res['moment_kip_ft'])} kip feet." , f"The shear is the load times the span over two, which is {_fmt(res['shear_kips'])} kips." , f"The deflection is {_fmt(res['deflection_in'])} inches, so the span ratio is {_fmt(res['span_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the moment the other way: the shear times the span over four is {_fmt(_r5(res['shear_kips'] * inp.get('span_ft') / 4))}, which is the moment." 
def alt_agrees(inp, res):
    return abs(res["moment_kip_ft"] - res["shear_kips"] * inp.get("span_ft") / 4) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"moment {_fmt(res['moment_kip_ft'])}", f"shear {_fmt(res['shear_kips'])}", f"deflection {_fmt(res['deflection_in'])}", f"span ratio {_fmt(res['span_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(10, 501)
        w = rng.randrange(10, 1001) / 100
        E = rng.randrange(1000, 30001)
        I = rng.randrange(100, 100001)
        d = 22.5 * w * L ** 4 / (E * I)
        if d < 1:
            over += 1
    return f'100 seeded bridges: {over} sag less than one inch and {100 - over} sag more.'

inputs = {'span_ft': 100, 'load_kips_per_ft': 2, 'modulus_ksi': 14500, 'inertia_in4': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


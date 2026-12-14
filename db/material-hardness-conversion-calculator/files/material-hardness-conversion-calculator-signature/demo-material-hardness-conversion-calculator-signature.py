"""Demo program for the Material Hardness Conversion Calculator Database (material-hardness-conversion-calculator-signature).
Run: python3 demo-material-hardness-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-hardness-conversion-calculator-signature record 1: What A Material Hardness Conversion Calculator Is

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
    p = inp.get("load_kgf")
    d_ball = inp.get("ball_diameter_mm")
    d_ind = inp.get("indent_diameter_mm")
    dv = inp.get("vickers_diagonal_mm")
    if not _is_num(p) or p < 1 or p > 100000:
        return {"error": "The load must be a number from one to one hundred thousand."}
    if not _is_num(d_ball) or d_ball < 1 or d_ball > 100:
        return {"error": "The ball diameter must be a number from one to one hundred."}
    if not _is_num(d_ind) or d_ind < 0.1 or d_ind > 100 or d_ind >= d_ball:
        return {"error": "The indent diameter must be a number from one tenth to below the ball diameter."}
    if not _is_num(dv) or dv < 0.1 or dv > 100:
        return {"error": "The Vickers diagonal must be a number from one tenth to one hundred."}
    hb = _r5(2 * p / (math.pi * d_ball * (d_ball - math.sqrt(d_ball * d_ball - d_ind * d_ind))))
    hv = _r5(1.854 * p / (dv * dv))
    ratio = _r5(hv / hb)
    return {"load_kgf": p, "ball_diameter_mm": d_ball, "indent_diameter_mm": d_ind,
            "vickers_diagonal_mm": dv, "brinell_hb": hb, "vickers_hv": hv,
            "hv_hb_ratio": ratio}
def _inputs_phrase(inp):
    return f"a test with {_fmt(inp.get('load_kgf'))} load, a {_fmt(inp.get('ball_diameter_mm'))} ball, a {_fmt(inp.get('indent_diameter_mm'))} indent, and a {_fmt(inp.get('vickers_diagonal_mm'))} diagonal" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Brinell hardness is twice the load over pi times the ball diameter times the ball diameter minus the square root of the ball diameter squared minus the indent diameter squared, which is {_fmt(res['brinell_hb'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Brinell hardness is twice the load {_fmt(inp.get('load_kgf'))} over pi times the ball diameter {_fmt(inp.get('ball_diameter_mm'))} times the ball diameter minus the square root of the ball diameter squared minus the indent diameter {_fmt(inp.get('indent_diameter_mm'))} squared, which is {_fmt(res['brinell_hb'])}." , f"The Vickers hardness is one point eight five four times the load {_fmt(inp.get('load_kgf'))} over the diagonal {_fmt(inp.get('vickers_diagonal_mm'))} squared, which is {_fmt(res['vickers_hv'])}." , f"The ratio is the Vickers hardness {_fmt(res['vickers_hv'])} over the Brinell hardness {_fmt(res['brinell_hb'])}, which is {_fmt(res['hv_hb_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the Vickers hardness over the Brinell hardness is {_fmt(_r5(res['vickers_hv'] / res['brinell_hb']))}, which is the ratio." 
def alt_agrees(inp, res):
    return abs(res["hv_hb_ratio"] - _r5(res["vickers_hv"] / res["brinell_hb"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Brinell hardness {_fmt(res['brinell_hb'])}", f"Vickers hardness {_fmt(res['vickers_hv'])}", f"hardness ratio {_fmt(res['hv_hb_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(100, 10000001) / 100
        d_ball = rng.randrange(100, 10001) / 100
        d_ind = rng.randrange(10, int(d_ball * 100)) / 100
        dv = rng.randrange(10, 10001) / 100
        hb = _r5(2 * p / (math.pi * d_ball * (d_ball - math.sqrt(d_ball * d_ball - d_ind * d_ind))))
        if hb > 200:
            over += 1
    return f'100 seeded samples: {over} over two hundred Brinell and {100 - over} at or under two hundred.'

inputs = {'load_kgf': 3000, 'ball_diameter_mm': 10, 'indent_diameter_mm': 3, 'vickers_diagonal_mm': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


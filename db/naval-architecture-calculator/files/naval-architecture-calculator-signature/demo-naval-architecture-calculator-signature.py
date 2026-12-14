"""Demo program for the Naval Architecture Calculator Database (naval-architecture-calculator-signature).
Run: python3 demo-naval-architecture-calculator-signature.py
The calculator computes from the numbers given.
"""
# naval-architecture-calculator-signature record 1: What A Naval Architecture Calculator Is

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
    L = inp.get("length_m")
    B = inp.get("beam_m")
    T = inp.get("draught_m")
    Cb = inp.get("block_coeff")
    if not _is_num(L) or L < 1 or L > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_num(B) or B < 1 or B > 100:
        return {"error": "The beam must be a number from one to one hundred."}
    if not _is_num(T) or T < 0.1 or T > 50:
        return {"error": "The draught must be a number from one tenth to fifty."}
    if not _is_num(Cb) or Cb < 0.1 or Cb > 1:
        return {"error": "The block coefficient must be a number from one tenth to one."}
    disp = _r5(L * B * T * Cb)
    tonnes = _r5(disp * 1.025)
    wp = _r5(L * B * 0.9)
    ratio = _r5(L / B)
    return {"length_m": L, "beam_m": B, "draught_m": T, "block_coeff": Cb,
            "displacement_m3": disp, "displacement_t": tonnes, "waterplane_m2": wp,
            "length_beam_ratio": ratio}
def _inputs_phrase(inp):
    return f"a hull {_fmt(inp.get('length_m'))} long and {_fmt(inp.get('beam_m'))} wide, drawing {_fmt(inp.get('draught_m'))} with a block coefficient of {_fmt(inp.get('block_coeff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The displacement is the length times the beam times the draught times the block coefficient, which is {_fmt(res['displacement_m3'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The displacement is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('beam_m'))} times {_fmt(inp.get('draught_m'))} times {_fmt(inp.get('block_coeff'))}, which is {_fmt(res['displacement_m3'])}." , f"The tonnes are {_fmt(res['displacement_m3'])} times one and twenty-five thousandths, which is {_fmt(res['displacement_t'])}." , f"The waterplane is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('beam_m'))} times nine tenths, which is {_fmt(res['waterplane_m2'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the length over the beam is {_fmt(_r5(inp.get('length_m') / inp.get('beam_m')))}, which is the length beam ratio." 
def alt_agrees(inp, res):
    return abs(res["length_beam_ratio"] - inp["length_m"] / inp["beam_m"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"displacement volume {_fmt(res['displacement_m3'])}", f"displacement tonnes {_fmt(res['displacement_t'])}", f"waterplane {_fmt(res['waterplane_m2'])}", f"length beam ratio {_fmt(res['length_beam_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(10, 5001) / 10
        B = rng.randrange(10, 1001) / 10
        T = rng.randrange(1, 501) / 10
        Cb = rng.randrange(1, 11) / 10
        if L * B * T * Cb * 1.025 > 10000:
            over += 1
    return f'100 seeded hulls: {over} with a displacement over ten thousand tonnes and {100 - over} at or under it.'

inputs = {'length_m': 100, 'beam_m': 20, 'draught_m': 8, 'block_coeff': 0.35}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


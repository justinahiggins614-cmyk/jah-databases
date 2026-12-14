"""Demo program for the Blood Gas Analysis Calculator Database (blood-gas-analysis-calculator-signature).
Run: python3 demo-blood-gas-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# blood-gas-analysis-calculator-signature record 1: What A Blood Gas Analysis Calculator Is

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
    ph = inp.get("ph")
    pc = inp.get("paco2")
    hc = inp.get("hco3")
    po = inp.get("pao2")
    fi = inp.get("fio2")
    for k, val, lo, hi in (("pH", ph, 0, 20), ("PaCO2", pc, 10, 120), ("bicarbonate", hc, 5, 60), ("PaO2", po, 20, 600), ("FiO2 percent", fi, 10, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    hplus = _r5(math.pow(10, 9 - ph))
    be = _r5(0.93 * (hc - 24.4 + 14.8 * (ph - 7.4)))
    pfr = _r5(po / (fi / 100))
    gap = _r5((713 * fi / 100 - pc / 0.8) - po)
    return {"ph": ph, "paco2": pc, "hco3": hc, "pao2": po, "fio2": fi,
            "h_plus": hplus, "base_excess": be, "pf_ratio": pfr, "aa_gap": gap}
def _inputs_phrase(inp):
    return f"pH {_fmt(inp.get('ph'))}, carbon dioxide {_fmt(inp.get('paco2'))}, bicarbonate {_fmt(inp.get('hco3'))}, oxygen {_fmt(inp.get('pao2'))}, and oxygen share {_fmt(inp.get('fio2'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hydrogen count is ten to the nine less the pH, which is {_fmt(res['h_plus'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hydrogen count is ten to the nine less the pH, which is {_fmt(res['h_plus'])}." , f"The base excess is nought point nine three times the bicarbonate less twenty-four point four plus fourteen point eight times the pH less seven point four, which is {_fmt(res['base_excess'])}." , f"The oxygen ratio is the oxygen over the oxygen share, which is {_fmt(res['pf_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the lung gap the other way: seven hundred and thirteen times the oxygen share less the carbon dioxide over nought point eight, less the oxygen, is {_fmt(res['aa_gap'])}." 
def alt_agrees(inp, res):
    return abs(_r5((713 * res["fio2"] / 100 - res["paco2"] / 0.8) - res["pao2"]) - res["aa_gap"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hydrogen count {_fmt(res['h_plus'])}", f"base excess {_fmt(res['base_excess'])}", f"oxygen ratio {_fmt(res['pf_ratio'])}", f"lung gap {_fmt(res['aa_gap'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ph = rng.randrange(680, 781) / 100
        if ph < 7.35:
            over += 1
    return f'100 seeded gases: {over} are on the sour side of seven point three five and {100 - over} are at or above it.'

inputs = {'ph': 7.4, 'paco2': 40, 'hco3': 24, 'pao2': 100, 'fio2': 21}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


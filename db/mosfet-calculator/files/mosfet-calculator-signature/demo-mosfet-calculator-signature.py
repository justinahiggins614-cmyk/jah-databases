"""Demo program for the MOSFET Calculator Database (mosfet-calculator-signature).
Run: python3 demo-mosfet-calculator-signature.py
The calculator computes from the numbers given.
"""
# mosfet-calculator-signature record 1: What A MOSFET Calculator Is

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
    vgs_v = inp.get("vgs_v")
    vth_v = inp.get("vth_v")
    vds_v = inp.get("vds_v")
    k_ma_v2 = inp.get("k_ma_v2")
    if not _is_num(vgs_v) or vgs_v <= 0 or vgs_v > 20:
        return {"error": "The gate-source voltage must be a number greater than zero and no more than twenty."}
    if not _is_num(vth_v) or vth_v <= 0 or vth_v > 10:
        return {"error": "The threshold voltage must be a number greater than zero and no more than ten."}
    if not _is_num(vds_v) or vds_v <= 0 or vds_v > 20:
        return {"error": "The drain-source voltage must be a number greater than zero and no more than twenty."}
    if not _is_num(k_ma_v2) or k_ma_v2 <= 0 or k_ma_v2 > 1000:
        return {"error": "The gain factor must be a number greater than zero and no more than one thousand."}
    if not (vds_v <= vgs_v - vth_v):
        return {"error": "The drain-source voltage must not exceed the overdrive voltage."}
    overdrive_v = _r5(vgs_v - vth_v)
    id_sat_ma = _r5(k_ma_v2 * overdrive_v * overdrive_v)
    id_lin_ma = _r5(k_ma_v2 * (2 * overdrive_v * vds_v - vds_v * vds_v))
    gm_ms = _r5(2 * k_ma_v2 * overdrive_v)
    return {"vgs_v": vgs_v, "vth_v": vth_v, "vds_v": vds_v, "k_ma_v2": k_ma_v2, "overdrive_v": overdrive_v, "id_sat_ma": id_sat_ma, "id_lin_ma": id_lin_ma, "gm_ms": gm_ms}
def _inputs_phrase(inp):
    return f"a mosfet with {_fmt(inp.get('vgs_v'))} volts, {_fmt(inp.get('vth_v'))} volts, {_fmt(inp.get('vds_v'))} volts and {_fmt(inp.get('k_ma_v2'))} milliamperes per volt squared" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The overdrive is the gate-source voltage minus the threshold voltage, which is {_fmt(res['overdrive_v'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The overdrive is the gate-source voltage minus the threshold voltage, which is {_fmt(res['overdrive_v'])}" , f"The saturation current is the gain factor times the overdrive squared, which is {_fmt(res['id_sat_ma'])}" , f"The linear current is the gain factor times twice the overdrive times the drain-source voltage minus the drain-source voltage squared, which is {_fmt(res['id_lin_ma'])}" ]
def alt_line(inp, res):
    return f"Check the transconductance the other way: twice the gain factor times the overdrive is {_fmt(_r5(2 * res['k_ma_v2'] * res['overdrive_v']))}, which is the transconductance." 
def alt_agrees(inp, res):
    return abs(res["gm_ms"] - 2 * res["k_ma_v2"] * res["overdrive_v"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"overdrive {_fmt(res['overdrive_v'])}", f"saturation current {_fmt(res['id_sat_ma'])}", f"linear current {_fmt(res['id_lin_ma'])}", f"transconductance {_fmt(res['gm_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['vgs_v'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        d['vth_v'] = rng.randrange(int(0.1 * 100), int(10 * 100) + 1) / 100.0
        d['vds_v'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        d['k_ma_v2'] = rng.randrange(int(0.01 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['overdrive_v'] > 4.0:
            over += 1
    return f'100 seeded mosfet: {over} with overdrive over {_fmt(4.0)} and {100 - over} at or under it.'

inputs = {'vgs_v': 5, 'vth_v': 1, 'vds_v': 2, 'k_ma_v2': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


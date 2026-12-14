"""Demo program for the Analog Circuit Calculator Database (analog-circuit-calculator-signature).
Run: python3 demo-analog-circuit-calculator-signature.py
The calculator computes from the numbers given.
"""
# analog-circuit-calculator-signature record 1: What An Analog Circuit Calculator Is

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
    resistance_ohm = inp.get("resistance_ohm")
    capacitance_uf = inp.get("capacitance_uf")
    vin_v = inp.get("vin_v")
    if not _is_num(resistance_ohm) or resistance_ohm <= 0 or resistance_ohm > 1000000:
        return {"error": "The resistance must be a number greater than zero and no more than one million."}
    if not _is_num(capacitance_uf) or capacitance_uf <= 0 or capacitance_uf > 100000:
        return {"error": "The capacitance must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(vin_v) or vin_v <= 0 or vin_v > 1000:
        return {"error": "The input voltage must be a number greater than zero and no more than one thousand."}
    cutoff_hz = _r5(1 / (2 * math.pi * resistance_ohm * capacitance_uf * 1e-6))
    time_constant_ms = _r5(resistance_ohm * capacitance_uf / 1000)
    vout_cutoff_v = _r5(vin_v / math.sqrt(2))
    reactance_1khz_ohm = _r5(1 / (2 * math.pi * 1000 * capacitance_uf * 1e-6))
    return {"resistance_ohm": resistance_ohm, "capacitance_uf": capacitance_uf, "vin_v": vin_v, "cutoff_hz": cutoff_hz, "time_constant_ms": time_constant_ms, "vout_cutoff_v": vout_cutoff_v, "reactance_1khz_ohm": reactance_1khz_ohm}
def _inputs_phrase(inp):
    return f"a analog circuit with {_fmt(inp.get('resistance_ohm'))} ohms, {_fmt(inp.get('capacitance_uf'))} microfarads and {_fmt(inp.get('vin_v'))} volts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cutoff frequency is one over two pi times the resistance times the capacitance in farads, which is {_fmt(res['cutoff_hz'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cutoff frequency is one over two pi times the resistance times the capacitance in farads, which is {_fmt(res['cutoff_hz'])}" , f"The time constant is the resistance times the capacitance over a thousand, which is {_fmt(res['time_constant_ms'])}" , f"The output at cutoff is the input voltage over the square root of two, which is {_fmt(res['vout_cutoff_v'])}" ]
def alt_line(inp, res):
    return f"Check the output at cutoff the other way: the input voltage over the square root of two is {_fmt(_r5(res['vin_v'] / math.sqrt(2)))}, which is the output at cutoff." 
def alt_agrees(inp, res):
    return abs(res["vout_cutoff_v"] - res["vin_v"] / math.sqrt(2)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cutoff frequency {_fmt(res['cutoff_hz'])}", f"time constant {_fmt(res['time_constant_ms'])}", f"output at cutoff {_fmt(res['vout_cutoff_v'])}", f"reactance at one kilohertz {_fmt(res['reactance_1khz_ohm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['resistance_ohm'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['capacitance_uf'] = rng.randrange(int(0.001 * 100), int(100000 * 100) + 1) / 100.0
        d['vin_v'] = rng.randrange(int(0.01 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['cutoff_hz'] > 159.15494:
            over += 1
    return f'100 seeded analog circuit: {over} with cutoff frequency over {_fmt(159.15494)} and {100 - over} at or under it.'

inputs = {'resistance_ohm': 1000, 'capacitance_uf': 1, 'vin_v': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Grid Stability Calculator Database (grid-stability-calculator-signature).
Run: python3 demo-grid-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# grid-stability-calculator-signature record 1: What A Grid Stability Calculator Is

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
    inertia_s = inp.get("inertia_s")
    power_mw = inp.get("power_mw")
    freq_hz = inp.get("freq_hz")
    disturbance_mw = inp.get("disturbance_mw")
    if not _is_num(inertia_s) or inertia_s <= 0 or inertia_s > 20:
        return {"error": "The inertia must be a number greater than zero and no more than twenty."}
    if not _is_num(power_mw) or power_mw <= 0 or power_mw > 10000:
        return {"error": "The power must be a number greater than zero and no more than ten thousand."}
    if not _is_num(freq_hz) or freq_hz <= 0 or freq_hz > 100:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred."}
    if not _is_num(disturbance_mw) or disturbance_mw <= 0 or disturbance_mw > 10000:
        return {"error": "The disturbance must be a number greater than zero and no more than ten thousand."}
    rocof_hz_s = _r5((disturbance_mw / power_mw) * freq_hz / (2 * inertia_s))
    kinetic_energy_mj = _r5(inertia_s * power_mw)
    disturbance_pct = _r5(disturbance_mw / power_mw * 100)
    freq_after_1s_hz = _r5(freq_hz - rocof_hz_s)
    return {"inertia_s": inertia_s, "power_mw": power_mw, "freq_hz": freq_hz, "disturbance_mw": disturbance_mw, "rocof_hz_s": rocof_hz_s, "kinetic_energy_mj": kinetic_energy_mj, "disturbance_pct": disturbance_pct, "freq_after_1s_hz": freq_after_1s_hz}
def _inputs_phrase(inp):
    return f"a grid stability with {_fmt(inp.get('inertia_s'))} seconds, {_fmt(inp.get('power_mw'))} megawatts, {_fmt(inp.get('freq_hz'))} hertz and {_fmt(inp.get('disturbance_mw'))} megawatts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rate of change of frequency is the disturbance over the power times the frequency over twice the inertia, which is {_fmt(res['rocof_hz_s'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rate of change of frequency is the disturbance over the power times the frequency over twice the inertia, which is {_fmt(res['rocof_hz_s'])}" , f"The kinetic energy is the inertia times the power, which is {_fmt(res['kinetic_energy_mj'])}" , f"The disturbance percent is the disturbance over the power times a hundred, which is {_fmt(res['disturbance_pct'])}" ]
def alt_line(inp, res):
    return f"Check the frequency after one second the other way: the frequency minus the rate of change of frequency is {_fmt(_r5(res['freq_hz'] - res['rocof_hz_s']))}, which is the frequency after one second." 
def alt_agrees(inp, res):
    return abs(res["freq_after_1s_hz"] - (res["freq_hz"] - res["rocof_hz_s"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rate of change of frequency {_fmt(res['rocof_hz_s'])}", f"kinetic energy {_fmt(res['kinetic_energy_mj'])}", f"disturbance percent {_fmt(res['disturbance_pct'])}", f"frequency after one second {_fmt(res['freq_after_1s_hz'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['inertia_s'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        d['power_mw'] = rng.randrange(int(1 * 100), int(10000 * 100) + 1) / 100.0
        d['freq_hz'] = rng.randrange(int(10 * 100), int(100 * 100) + 1) / 100.0
        d['disturbance_mw'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['rocof_hz_s'] > 0.5:
            over += 1
    return f'100 seeded grid stability: {over} with rate of change of frequency over {_fmt(0.5)} and {100 - over} at or under it.'

inputs = {'inertia_s': 5, 'power_mw': 1000, 'freq_hz': 50, 'disturbance_mw': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


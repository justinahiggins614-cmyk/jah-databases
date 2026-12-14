"""Demo program for the Reactive Power Calculator Database (reactive-power-calculator-signature).
Run: python3 demo-reactive-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# reactive-power-calculator-signature record 1: What A Reactive Power Calculator Is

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
    real_power_kw = inp.get("real_power_kw")
    reactive_power_kvar = inp.get("reactive_power_kvar")
    voltage_v = inp.get("voltage_v")
    freq_hz = inp.get("freq_hz")
    if not _is_num(real_power_kw) or real_power_kw <= 0 or real_power_kw > 100000:
        return {"error": "The real power must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(reactive_power_kvar) or reactive_power_kvar < 0 or reactive_power_kvar > 100000:
        return {"error": "The reactive power must be a number from zero to one hundred thousand."}
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 100000:
        return {"error": "The voltage must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(freq_hz) or freq_hz <= 0 or freq_hz > 1000:
        return {"error": "The frequency must be a number greater than zero and no more than one thousand."}
    apparent_power_kva = _r5(math.sqrt(real_power_kw * real_power_kw + reactive_power_kvar * reactive_power_kvar))
    power_factor = _r5(real_power_kw / apparent_power_kva)
    current_a = _r5(apparent_power_kva * 1000 / voltage_v)
    capacitor_uf = _r5(reactive_power_kvar * 1000 / (2 * math.pi * freq_hz * voltage_v * voltage_v) * 1e6)
    return {"real_power_kw": real_power_kw, "reactive_power_kvar": reactive_power_kvar, "voltage_v": voltage_v, "freq_hz": freq_hz, "apparent_power_kva": apparent_power_kva, "power_factor": power_factor, "current_a": current_a, "capacitor_uf": capacitor_uf}
def _inputs_phrase(inp):
    return f"a reactive power with {_fmt(inp.get('real_power_kw'))} kilowatts, {_fmt(inp.get('reactive_power_kvar'))} kilovolt-amperes reactive, {_fmt(inp.get('voltage_v'))} volts and {_fmt(inp.get('freq_hz'))} hertz" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The apparent power is the square root of real power squared plus reactive power squared, which is {_fmt(res['apparent_power_kva'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The apparent power is the square root of real power squared plus reactive power squared, which is {_fmt(res['apparent_power_kva'])}" , f"The power factor is the real power over the apparent power, which is {_fmt(res['power_factor'])}" , f"The current is the apparent power times a thousand over the voltage, which is {_fmt(res['current_a'])}" ]
def alt_line(inp, res):
    return f"Check the power factor the other way: the real power over the apparent power is {_fmt(_r5(res['real_power_kw'] / res['apparent_power_kva']))}, which is the power factor." 
def alt_agrees(inp, res):
    return abs(res["power_factor"] - res["real_power_kw"] / res["apparent_power_kva"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"apparent power {_fmt(res['apparent_power_kva'])}", f"power factor {_fmt(res['power_factor'])}", f"current {_fmt(res['current_a'])}", f"capacitor size {_fmt(res['capacitor_uf'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['real_power_kw'] = rng.randrange(int(0.1 * 100), int(100000 * 100) + 1) / 100.0
        d['reactive_power_kvar'] = rng.randrange(int(0 * 100), int(100000 * 100) + 1) / 100.0
        d['voltage_v'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['freq_hz'] = rng.randrange(int(10 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['apparent_power_kva'] > 111.8034:
            over += 1
    return f'100 seeded reactive power: {over} with apparent power over {_fmt(111.8034)} and {100 - over} at or under it.'

inputs = {'real_power_kw': 100, 'reactive_power_kvar': 50, 'voltage_v': 400, 'freq_hz': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


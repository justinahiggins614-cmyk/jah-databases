"""Demo program for the Neutrino Oscillation Calculator Database (neutrino-oscillation-calculator-signature).
Run: python3 demo-neutrino-oscillation-calculator-signature.py
The calculator computes from the numbers given.
"""
# neutrino-oscillation-calculator-signature record 1: What A Neutrino Oscillation Calculator Is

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
    energy = inp.get("energy")
    distance = inp.get("distance")
    mixing = inp.get("mixing")
    if not _is_num(energy) or energy < 0.1 or energy > 100:
        return {"error": "The energy must be a number in its working range."}
    if not _is_num(distance) or distance < 1 or distance > 10000:
        return {"error": "The distance must be a number in its working range."}
    if not _is_num(mixing) or mixing < 0 or mixing > 90:
        return {"error": "The mixing angle must be a number in its working range."}
    phase = _r5(1.27 * 0.0025 * distance / energy)
    survival = _r5(1 - pow(math.sin(2 * mixing * math.pi / 180), 2) * pow(math.sin(phase), 2))
    osc_length = _r5(2.48 * energy / 0.0025)
    appearance = _r5(1 - survival)
    return {"energy": energy, "distance": distance, "mixing": mixing, "phase": phase, "survival": survival, "osc_length": osc_length, "appearance": appearance}
def _inputs_phrase(inp):
    return f"a neutrino oscillation of {_fmt(inp.get('energy'))} units, {_fmt(inp.get('distance'))} units and {_fmt(inp.get('mixing'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The appearance probability from these inputs is {_fmt(res['appearance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The oscillation phase is one point two seven times nought point nought nought two five times {_fmt(inp.get('distance'))} over {_fmt(inp.get('energy'))}, which is {_fmt(res['phase'])}." , f"The survival probability is one minus sine squared of twice {_fmt(inp.get('mixing'))} degrees times sine squared of {_fmt(res['phase'])}, which is {_fmt(res['survival'])}." , f"The oscillation length is two point four eight times {_fmt(inp.get('energy'))} over nought point nought nought two five, which is {_fmt(res['osc_length'])}." ]
def alt_line(inp, res):
    return f"Check the appearance probability the other way: {_fmt(_r5(1 - res['survival']))} from the rounded measures, which is the appearance probability." 
def alt_agrees(inp, res):
    return abs(res["appearance"] - _r5(1 - res['survival'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"oscillation phase {_fmt(res['phase'])}", f"survival probability {_fmt(res['survival'])}", f"oscillation length {_fmt(res['osc_length'])}", f"appearance probability {_fmt(res['appearance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(100, 1000001) / 100
        v2 = rng.randrange(0, 9001) / 100
        r = calc_compute({"energy": v0, "distance": v1, "mixing": v2})
        if 'phase' in r and r['phase'] > 0.1:
            over += 1
    return f'100 seeded neutrino oscillation calculators: {over} with an oscillation phase over one tenth and {100 - over} at or under it.'

inputs = {'energy': 10, 'distance': 1000, 'mixing': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


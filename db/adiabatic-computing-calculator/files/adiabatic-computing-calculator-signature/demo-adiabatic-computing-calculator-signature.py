"""Demo program for the Adiabatic Computing Calculator Database (adiabatic-computing-calculator-signature).
Run: python3 demo-adiabatic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# adiabatic-computing-calculator-signature record 1: What An Adiabatic Computing Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    c = inp.get("capacitance")
    v = inp.get("voltage")
    f = inp.get("frequency")
    r = inp.get("ramp_factor")
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The capacitance must be a whole number from one to one thousand."}
    if not _is_num(v) or v <= 0 or v > 5:
        return {"error": "The voltage must be a number more than zero and no more than five."}
    if not _is_whole(f) or f < 1 or f > 10000:
        return {"error": "The frequency must be a whole number from one to ten thousand."}
    if not _is_num(r) or r <= 0 or r >= 1:
        return {"error": "The ramp factor must be a number more than zero and less than one."}
    c = int(c)
    v = float(v)
    f = int(f)
    r = float(r)
    energy = _r5(0.5 * c * v * v)
    adiabatic = _r5(energy * r)
    saving = _r5(energy - adiabatic)
    return {"capacitance": c, "voltage": v, "frequency": f, "ramp_factor": r,
            "energy_per_switch": energy,
            "power_mw": _r5(energy * f / 1000),
            "adiabatic_energy": adiabatic,
            "saving_percent": _r5(saving / energy * 100)}

def _inputs_phrase(inp):
    return (f"capacitance {_fmt(inp.get('capacitance'))} with voltage {_fmt(inp.get('voltage'))}, "
            f"frequency {_fmt(inp.get('frequency'))}, ramp factor {_fmt(inp.get('ramp_factor'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The energy per switch is one half {_fmt(inp.get('capacitance'))} times "
            f"{_fmt(inp.get('voltage'))} squared, which is {_fmt(res['energy_per_switch'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The energy per switch is one half {_fmt(inp.get('capacitance'))} times {_fmt(inp.get('voltage'))} squared, which is {_fmt(res['energy_per_switch'])}.",
            f"The power is {_fmt(res['energy_per_switch'])} times {_fmt(inp.get('frequency'))} over one thousand, which is {_fmt(res['power_mw'])}.",
            f"The adiabatic energy is {_fmt(res['energy_per_switch'])} times {_fmt(inp.get('ramp_factor'))}, which is {_fmt(res['adiabatic_energy'])}."]

def alt_line(inp, res):
    return (f"Add them back: the adiabatic energy plus the saving are "
            f"{_fmt(res['adiabatic_energy'])} plus {_fmt(_r5(res['energy_per_switch'] - res['adiabatic_energy']))}, which is "
            f"{_fmt(_r5(res['adiabatic_energy'] + _r5(res['energy_per_switch'] - res['adiabatic_energy'])))}, the energy per switch.")

def alt_agrees(inp, res):
    return _r5(res["adiabatic_energy"] + _r5(res["energy_per_switch"] - res["adiabatic_energy"])) == res["energy_per_switch"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy per switch {_fmt(res['energy_per_switch'])}",
            f"power {_fmt(res['power_mw'])}",
            f"adiabatic energy {_fmt(res['adiabatic_energy'])}",
            f"saving percent {_fmt(res['saving_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 501)
        v = rng.randrange(10, 501) / 100.0
        r = rng.randrange(1, 100) / 100.0
        if 0.5 * c * v * v * r > 100:
            over += 1
    return f"100 seeded adiabatic switches: {over} with an adiabatic energy over a hundred and {100 - over} at or under it."

inputs = {'capacitance': 100, 'voltage': 1.0, 'frequency': 1000, 'ramp_factor': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


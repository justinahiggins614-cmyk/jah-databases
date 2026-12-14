"""Demo program for the Nuclear Magnetic Resonance Calculator Database (nuclear-magnetic-resonance-calculator-signature).
Run: python3 demo-nuclear-magnetic-resonance-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-magnetic-resonance-calculator-signature record 1: What A Nuclear Magnetic Resonance Calculator Is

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
    f = inp.get("frequency")
    ref = inp.get("reference_freq")
    j = inp.get("coupling")
    n = inp.get("scans")
    if not _is_num(f) or f < 0 or f > 1000000:
        return {"error": "The frequency must be a number from zero to one million."}
    if not _is_num(ref) or ref <= 0 or ref > 1000000:
        return {"error": "The reference frequency must be a number greater than zero and no more than one million."}
    if not _is_num(j) or j < 0 or j > 1000000:
        return {"error": "The coupling must be a number from zero to one million."}
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The scans must be a whole number from one to one million."}
    shift = _r5((f - ref) / ref * 1000000)
    fdiff = _r5((f - ref) * 1000000)
    snr = _r5(math.sqrt(n))
    sps = _r5(shift / n)
    return {"frequency": f, "reference_freq": ref,
            "coupling": j, "scans": int(n),
            "chemical_shift_ppm": shift, "freq_diff_hz": fdiff,
            "signal_to_noise": snr, "shift_per_scan": sps}
def _inputs_phrase(inp):
    return f"a nuclear magnetic resonance of frequency {_fmt(inp.get('frequency'))} against reference {_fmt(inp.get('reference_freq'))} with coupling {_fmt(inp.get('coupling'))} over {_fmt(inp.get('scans'))} scans" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The chemical shift is {_fmt(inp.get('frequency'))} minus {_fmt(inp.get('reference_freq'))} over {_fmt(inp.get('reference_freq'))} times one million, which is {_fmt(res['chemical_shift_ppm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The chemical shift is {_fmt(inp.get('frequency'))} minus {_fmt(inp.get('reference_freq'))} over {_fmt(inp.get('reference_freq'))} times one million, which is {_fmt(res['chemical_shift_ppm'])}." , f"The frequency difference is {_fmt(inp.get('frequency'))} minus {_fmt(inp.get('reference_freq'))} times one million, which is {_fmt(res['freq_diff_hz'])}." , f"The signal to noise is the square root of {_fmt(inp.get('scans'))}, which is {_fmt(res['signal_to_noise'])}." ]
def alt_line(inp, res):
    return f"Check the shift the other way: the shift per scan times the scans is {_fmt(_r5(res['shift_per_scan'] * res['scans']))}, which is the chemical shift." 
def alt_agrees(inp, res):
    return abs(_r5(res["shift_per_scan"] * res["scans"]) - res["chemical_shift_ppm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"chemical shift {_fmt(res['chemical_shift_ppm'])}", f"frequency difference {_fmt(res['freq_diff_hz'])}", f"signal to noise {_fmt(res['signal_to_noise'])}", f"shift per scan {_fmt(res['shift_per_scan'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(0, 100000001) / 100
        r = rng.randrange(1, 100000001) / 100
        if abs(f - r) / r * 1000000 > 100:
            over += 1
    return f'100 seeded resonances: {over} with a chemical shift over one hundred and {100 - over} at or under it.'

inputs = {'frequency': 500, 'reference_freq': 499.999, 'coupling': 7, 'scans': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


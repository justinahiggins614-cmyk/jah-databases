"""Demo program for the Synthetic Aperture Radar Analysis Calculator Database (synthetic-aperture-radar-analysis-calculator-signature).
Run: python3 demo-synthetic-aperture-radar-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-aperture-radar-analysis-calculator-signature record 1: What A Synthetic Aperture Radar Analysis Calculator Is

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
    pulses = inp.get("pulses")
    rate = inp.get("pulse_rate_hz")
    aperture = inp.get("aperture_m")
    targets = inp.get("targets")
    if not _is_whole(pulses) or pulses < 1 or pulses > 1000000:
        return {"error": "The pulses must be a whole number from one to one million."}
    if not _is_num(rate) or rate <= 0 or rate > 100000:
        return {"error": "The pulse rate must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(aperture) or aperture < 0 or aperture > 10000:
        return {"error": "The aperture must be a number from zero to ten thousand."}
    if not _is_whole(targets) or targets < 1 or targets > 100000:
        return {"error": "The targets must be a whole number from one to one hundred thousand."}
    time_s = _r5(pulses / rate)
    ppt = _r5(pulses / targets)
    tps = _r5(targets / time_s) if time_s != 0 else 0.0
    arate = _r5(aperture / time_s) if time_s != 0 else 0.0
    return {"pulses": int(pulses), "pulse_rate_hz": rate,
            "aperture_m": aperture, "targets": int(targets),
            "observation_time_s": time_s, "pulses_per_target": ppt,
            "targets_per_second": tps, "aperture_rate_m_per_s": arate}
def _inputs_phrase(inp):
    return f"a radar analysis of {_fmt(inp.get('pulses'))} pulses at {_fmt(inp.get('pulse_rate_hz'))} hertz over {_fmt(inp.get('aperture_m'))} metres for {_fmt(inp.get('targets'))} targets" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The observation time is {_fmt(inp.get('pulses'))} over {_fmt(inp.get('pulse_rate_hz'))}, which is {_fmt(res['observation_time_s'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The observation time is {_fmt(inp.get('pulses'))} over {_fmt(inp.get('pulse_rate_hz'))}, which is {_fmt(res['observation_time_s'])}." , f"The pulses per target are {_fmt(inp.get('pulses'))} over {_fmt(inp.get('targets'))}, which is {_fmt(res['pulses_per_target'])}." , f"The targets per second are {_fmt(inp.get('targets'))} over {_fmt(res['observation_time_s'])}, which is {_fmt(res['targets_per_second'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the pulses per target times the targets is {_fmt(_r5(res['pulses_per_target'] * res['targets']))}, which is the pulses." 
def alt_agrees(inp, res):
    return abs(_r5(res["pulses_per_target"] * res["targets"]) - res["pulses"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"observation time {_fmt(res['observation_time_s'])}", f"pulses per target {_fmt(res['pulses_per_target'])}", f"targets per second {_fmt(res['targets_per_second'])}", f"aperture rate {_fmt(res['aperture_rate_m_per_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1000001)
        r = rng.randrange(1, 1000001) / 10
        if p / r > 100:
            over += 1
    return f'100 seeded analyses: {over} with an observation time over one hundred seconds and {100 - over} at or under it.'

inputs = {'pulses': 10000, 'pulse_rate_hz': 1000, 'aperture_m': 500, 'targets': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


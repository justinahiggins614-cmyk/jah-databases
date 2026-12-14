"""Demo program for the Ultrafast Laser Calculator Database (ultrafast-laser-calculator-signature).
Run: python3 demo-ultrafast-laser-calculator-signature.py
The calculator computes from the numbers given.
"""
# ultrafast-laser-calculator-signature record 1: What An Ultrafast Laser Calculator Is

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
    pulse_energy_uj = inp.get("pulse_energy_uj")
    pulse_duration_fs = inp.get("pulse_duration_fs")
    rep_rate_khz = inp.get("rep_rate_khz")
    if not _is_num(pulse_energy_uj) or pulse_energy_uj < 0.1 or pulse_energy_uj > 1000:
        return {"error": "The pulse energy must be a number from one tenth to one thousand."}
    if not _is_num(pulse_duration_fs) or pulse_duration_fs < 10 or pulse_duration_fs > 10000:
        return {"error": "The pulse duration must be a number from ten to ten thousand."}
    if not _is_num(rep_rate_khz) or rep_rate_khz < 1 or rep_rate_khz > 1000:
        return {"error": "The repetition rate must be a number from one to one thousand."}
    peak_power_mw = _r5(pulse_energy_uj / pulse_duration_fs * 1000000)
    avg_power_w = _r5(pulse_energy_uj / 1000000 * rep_rate_khz * 1000)
    pulses_per_second = _r5(rep_rate_khz * 1000)
    energy_per_pulse_nj = _r5(pulse_energy_uj * 1000)
    return {"pulse_energy_uj": pulse_energy_uj, "pulse_duration_fs": pulse_duration_fs, "rep_rate_khz": rep_rate_khz, "peak_power_mw": peak_power_mw, "avg_power_w": avg_power_w, "pulses_per_second": pulses_per_second, "energy_per_pulse_nj": energy_per_pulse_nj}
def _inputs_phrase(inp):
    return f"An ultrafast laser calculator with pulse energy {_fmt(inp.get('pulse_energy_uj'))} microjoules, pulse duration {_fmt(inp.get('pulse_duration_fs'))} femtoseconds, repetition rate {_fmt(inp.get('rep_rate_khz'))} kilohertz"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak power is {_fmt(inp.get('pulse_energy_uj'))} over {_fmt(inp.get('pulse_duration_fs'))} times one million, which is {_fmt(res['peak_power_mw'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The peak power is {_fmt(inp.get('pulse_energy_uj'))} over {_fmt(inp.get('pulse_duration_fs'))} times one million, which is {_fmt(res['peak_power_mw'])}.", f"The average power is {_fmt(inp.get('pulse_energy_uj'))} over one million times {_fmt(inp.get('rep_rate_khz'))} times one thousand, which is {_fmt(res['avg_power_w'])}.", f"The pulses per second are {_fmt(inp.get('rep_rate_khz'))} times one thousand, which is {_fmt(res['pulses_per_second'])}."]
def alt_line(inp, res):
    return f"Check the peak power the other way: the pulse energy over the pulse duration times one million is {_fmt(_r5(res['pulse_energy_uj'] / res['pulse_duration_fs'] * 1000000))}, which is the peak power."
def alt_agrees(inp, res):
    return abs(res['peak_power_mw'] - (res['pulse_energy_uj'] / res['pulse_duration_fs'] * 1000000)) <= 0.00001 * max(1, abs(res['peak_power_mw']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"peak power {_fmt(res['peak_power_mw'])}", f"average power {_fmt(res['avg_power_w'])}", f"pulses per second {_fmt(res['pulses_per_second'])}", f"energy per pulse {_fmt(res['energy_per_pulse_nj'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"pulse_energy_uj": rng.randrange(10, 100001) / 100, "pulse_duration_fs": rng.randrange(1000, 1000001) / 100, "rep_rate_khz": rng.randrange(100, 100001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['peak_power_mw'] > 50:
            over += 1
    return f'100 seeded ultrafast laser calculators: {over} with peak power over 50 and {100 - over} at or under it.'

inputs = {'pulse_energy_uj': 10, 'pulse_duration_fs': 100, 'rep_rate_khz': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


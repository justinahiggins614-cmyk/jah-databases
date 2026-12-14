"""Demo program for the Transistor Modeling Calculator Database (transistor-modeling-calculator-signature).
Run: python3 demo-transistor-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# transistor-modeling-calculator-signature record 1: What A Transistor Modeling Calculator Is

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
    beta = inp.get("beta")
    base_current_ua = inp.get("base_current_ua")
    vbe_v = inp.get("vbe_v")
    if not _is_num(beta) or beta <= 0 or beta > 1000:
        return {"error": "The beta must be a number greater than zero and no more than one thousand."}
    if not _is_num(base_current_ua) or base_current_ua <= 0 or base_current_ua > 10000:
        return {"error": "The base current must be a number greater than zero and no more than ten thousand."}
    if not _is_num(vbe_v) or vbe_v <= 0 or vbe_v > 2:
        return {"error": "The base-emitter voltage must be a number greater than zero and no more than two."}
    collector_current_ma = _r5(beta * base_current_ua / 1000)
    emitter_current_ma = _r5(collector_current_ma + base_current_ua / 1000)
    transconductance_s = _r5((collector_current_ma / 1000) / 0.02585)
    base_power_uw = _r5(vbe_v * base_current_ua)
    return {"beta": beta, "base_current_ua": base_current_ua, "vbe_v": vbe_v, "collector_current_ma": collector_current_ma, "emitter_current_ma": emitter_current_ma, "transconductance_s": transconductance_s, "base_power_uw": base_power_uw}
def _inputs_phrase(inp):
    return f"a transistor modeling with {_fmt(inp.get('beta'))} current gain, {_fmt(inp.get('base_current_ua'))} microamperes and {_fmt(inp.get('vbe_v'))} volts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The collector current is the beta times the base current over a thousand, which is {_fmt(res['collector_current_ma'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The collector current is the beta times the base current over a thousand, which is {_fmt(res['collector_current_ma'])}" , f"The emitter current is the collector current plus the base current in milliamperes, which is {_fmt(res['emitter_current_ma'])}" , f"The transconductance is the collector current in amperes over the thermal voltage, which is {_fmt(res['transconductance_s'])}" ]
def alt_line(inp, res):
    return f"Check the emitter current the other way: the collector current plus the base current in milliamperes is {_fmt(_r5(res['collector_current_ma'] + res['base_current_ua'] / 1000))}, which is the emitter current." 
def alt_agrees(inp, res):
    return abs(res["emitter_current_ma"] - (res["collector_current_ma"] + res["base_current_ua"] / 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"collector current {_fmt(res['collector_current_ma'])}", f"emitter current {_fmt(res['emitter_current_ma'])}", f"transconductance {_fmt(res['transconductance_s'])}", f"base power {_fmt(res['base_power_uw'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['beta'] = rng.randrange(int(1 * 100), int(1000 * 100) + 1) / 100.0
        d['base_current_ua'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['vbe_v'] = rng.randrange(int(0.1 * 100), int(2 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['collector_current_ma'] > 1.0:
            over += 1
    return f'100 seeded transistor modeling: {over} with collector current over {_fmt(1.0)} and {100 - over} at or under it.'

inputs = {'beta': 100, 'base_current_ua': 10, 'vbe_v': 0.7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


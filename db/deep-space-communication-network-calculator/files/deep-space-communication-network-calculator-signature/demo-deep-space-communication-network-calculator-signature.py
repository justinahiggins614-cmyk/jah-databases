"""Demo program for the Deep-Space Communication Network Calculator Database (deep-space-communication-network-calculator-signature).
Run: python3 demo-deep-space-communication-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# deep-space-communication-network-calculator-signature record 1: What A Deep-Space Communication Network Calculator Is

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
    relays = inp.get("relays")
    antennas = inp.get("antennas")
    signals = inp.get("signals")
    distance = inp.get("distance")
    if not _is_whole(relays) or relays < 2 or relays > 10000:
        return {"error": "The relay count must be a whole number from two to ten thousand."}
    if not _is_whole(antennas) or antennas < 2 or antennas > 1000:
        return {"error": "The antenna count must be a whole number from two to one thousand."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    if not _is_whole(distance) or distance < 2 or distance > 1000000:
        return {"error": "The distance count must be a whole number from two to one million."}
    signals_per_relay = _r5(inp.get("signals") / inp.get("relays") if inp.get("relays") > 0 else 0)
    antennas_per_relay = _r5(inp.get("antennas") / inp.get("relays") if inp.get("relays") > 0 else 0)
    distance_per_signal = _r5(inp.get("distance") / inp.get("signals") if inp.get("signals") > 0 else 0)
    total_links = _r5(inp.get("signals") + inp.get("antennas"))
    return {"relays": relays, "antennas": antennas, "signals": signals, "distance": distance, "signals_per_relay": signals_per_relay, "antennas_per_relay": antennas_per_relay, "distance_per_signal": distance_per_signal, "total_links": total_links}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('relays'))}, {_fmt(inp.get('antennas'))}, {_fmt(inp.get('signals'))}, and {_fmt(inp.get('distance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signals per relay is {_fmt(res['signals_per_relay'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signals per relay are the signals over the relays, which is {_fmt(res['signals_per_relay'])}." , f"The antennas per relay are the antennas over the relays, which is {_fmt(res['antennas_per_relay'])}." , f"The distance per signal are the distance over the signals, which is {_fmt(res['distance_per_signal'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the signals per relay times the relays gives {_fmt(_r5(res['signals_per_relay'] * (inp.get('relays'))))} which is the signal count." 
def alt_agrees(inp, res):
    return abs(_r5(res['signals_per_relay'] * (inp.get('relays'))) - (inp.get('signals'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signals per relay {_fmt(res['signals_per_relay'])}", f"antennas per relay {_fmt(res['antennas_per_relay'])}", f"distance per signal {_fmt(res['distance_per_signal'])}", f"total links {_fmt(res['total_links'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'relays': rng.randrange(2, 10001), 'antennas': rng.randrange(2, 1001), 'signals': rng.randrange(2, 100001), 'distance': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["signals_per_relay"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a signals per relay above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'relays': 20, 'antennas': 40, 'signals': 200, 'distance': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


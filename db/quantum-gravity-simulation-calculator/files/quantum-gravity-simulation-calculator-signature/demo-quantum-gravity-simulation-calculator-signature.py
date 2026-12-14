"""Demo program for the Quantum Gravity Simulation Calculator Database (quantum-gravity-simulation-calculator-signature).
Run: python3 demo-quantum-gravity-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-gravity-simulation-calculator-signature record 1: What A Quantum Gravity Simulation Calculator Is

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
    quanta = inp.get("quanta")
    states = inp.get("states")
    gravitons = inp.get("gravitons")
    events = inp.get("events")
    if not _is_whole(quanta) or quanta < 2 or quanta > 10000:
        return {"error": "The quantum count must be a whole number from two to ten thousand."}
    if not _is_whole(states) or states < 2 or states > 100000:
        return {"error": "The state count must be a whole number from two to one hundred thousand."}
    if not _is_whole(gravitons) or gravitons < 0 or gravitons > 10000:
        return {"error": "The graviton count must be a whole number from zero to ten thousand."}
    if not _is_whole(events) or events < 0 or events > 100000:
        return {"error": "The event count must be a whole number from zero to one hundred thousand."}
    states_per_quantum = _r5(inp.get("states") / inp.get("quanta") if inp.get("quanta") > 0 else 0)
    events_per_state = _r5(inp.get("events") / inp.get("states") if inp.get("states") > 0 else 0)
    gravitons_per_quantum = _r5(inp.get("gravitons") / inp.get("quanta") if inp.get("quanta") > 0 else 0)
    total_counts = _r5(inp.get("quanta") + inp.get("states"))
    return {"quanta": quanta, "states": states, "gravitons": gravitons, "events": events, "states_per_quantum": states_per_quantum, "events_per_state": events_per_state, "gravitons_per_quantum": gravitons_per_quantum, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('quanta'))}, {_fmt(inp.get('states'))}, {_fmt(inp.get('gravitons'))}, and {_fmt(inp.get('events'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The states per quantum is {_fmt(res['states_per_quantum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The states per quantum are the states over the quanta, which is {_fmt(res['states_per_quantum'])}." , f"The events per state are the events over the states, which is {_fmt(res['events_per_state'])}." , f"The gravitons per quantum are the gravitons over the quanta, which is {_fmt(res['gravitons_per_quantum'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the states per quantum times the quanta gives {_fmt(_r5(res['states_per_quantum'] * (inp.get('quanta'))))} which is the state count." 
def alt_agrees(inp, res):
    return abs(_r5(res['states_per_quantum'] * (inp.get('quanta'))) - (inp.get('states'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"states per quantum {_fmt(res['states_per_quantum'])}", f"events per state {_fmt(res['events_per_state'])}", f"gravitons per quantum {_fmt(res['gravitons_per_quantum'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'quanta': rng.randrange(2, 10001), 'states': rng.randrange(2, 100001), 'gravitons': rng.randrange(0, 10001), 'events': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["states_per_quantum"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a states per quantum above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'quanta': 100, 'states': 10000, 'gravitons': 500, 'events': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


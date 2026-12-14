"""Demo program for the Airport Operations Calculator Database (airport-operations-calculator-signature).
Run: python3 demo-airport-operations-calculator-signature.py
The calculator computes from the numbers given.
"""
# airport-operations-calculator-signature record 1: What An Airport Operations Calculator Is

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
    flights = inp.get("flights")
    passengers = inp.get("passengers")
    gates = inp.get("gates")
    delays = inp.get("delays")
    if not _is_whole(flights) or flights < 1 or flights > 10000:
        return {"error": "The flight count must be a whole number from one to ten thousand."}
    if not _is_whole(passengers) or passengers < 0 or passengers > 1000000:
        return {"error": "The passenger count must be a whole number from zero to one million."}
    if not _is_whole(gates) or gates < 1 or gates > 500:
        return {"error": "The gate count must be a whole number from one to five hundred."}
    if not _is_whole(delays) or delays < 0 or delays > 10000:
        return {"error": "The delay count must be a whole number from zero to ten thousand."}
    pax_per_flight = _r5(inp.get("passengers") / inp.get("flights") if inp.get("flights") > 0 else 0)
    on_time = _r5(max(0, inp.get("flights") - inp.get("delays")))
    delay_pct = _r5(inp.get("delays") / inp.get("flights") * 100 if inp.get("flights") > 0 else 0)
    pax_per_gate = _r5(inp.get("passengers") / inp.get("gates") if inp.get("gates") > 0 else 0)
    return {"flights": flights, "passengers": passengers, "gates": gates, "delays": delays, "pax_per_flight": pax_per_flight, "on_time": on_time, "delay_pct": delay_pct, "pax_per_gate": pax_per_gate}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('flights'))}, {_fmt(inp.get('passengers'))}, {_fmt(inp.get('gates'))}, and {_fmt(inp.get('delays'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The passengers per flight is {_fmt(res['pax_per_flight'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The passengers per flight are the passengers over the flights, which is {_fmt(res['pax_per_flight'])}." , f"The on-time flights are the flights less the delays, never below zero, which is {_fmt(res['on_time'])}." , f"The delay share is the delays over the flights, times one hundred, which is {_fmt(res['delay_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the passengers per flight times the flights gives {_fmt(_r5(res['pax_per_flight'] * (inp.get('flights'))))} which is the passenger count." 
def alt_agrees(inp, res):
    return abs(_r5(res['pax_per_flight'] * (inp.get('flights'))) - (inp.get('passengers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"passengers per flight {_fmt(res['pax_per_flight'])}", f"on-time flights {_fmt(res['on_time'])}", f"delay share {_fmt(res['delay_pct'])}", f"passengers per gate {_fmt(res['pax_per_gate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'flights': rng.randrange(1, 10001), 'passengers': rng.randrange(0, 1000001), 'gates': rng.randrange(1, 501), 'delays': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["pax_per_flight"] > 150.0:
            over += 1
    return f'100 seeded sets: {over} have a passengers per flight above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'flights': 100, 'passengers': 15000, 'gates': 20, 'delays': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


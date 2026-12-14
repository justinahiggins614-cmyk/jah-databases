"""Demo program for the Deep-Time Scenario Calculator Database (deep-time-scenario-calculator-signature).
Run: python3 demo-deep-time-scenario-calculator-signature.py
The calculator computes from the numbers given.
"""
# deep-time-scenario-calculator-signature record 1: What A Deep-Time Scenario Calculator Is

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
    eras = inp.get("eras")
    events = inp.get("events")
    species = inp.get("species")
    climates = inp.get("climates")
    if not _is_whole(eras) or eras < 2 or eras > 1000:
        return {"error": "The era count must be a whole number from two to one thousand."}
    if not _is_whole(events) or events < 2 or events > 100000:
        return {"error": "The event count must be a whole number from two to one hundred thousand."}
    if not _is_whole(species) or species < 2 or species > 100000:
        return {"error": "The species count must be a whole number from two to one hundred thousand."}
    if not _is_whole(climates) or climates < 2 or climates > 1000:
        return {"error": "The climate count must be a whole number from two to one thousand."}
    events_per_era = _r5(inp.get("events") / inp.get("eras") if inp.get("eras") > 0 else 0)
    species_per_era = _r5(inp.get("species") / inp.get("eras") if inp.get("eras") > 0 else 0)
    climates_per_era = _r5(inp.get("climates") / inp.get("eras") if inp.get("eras") > 0 else 0)
    total_marks = _r5(inp.get("events") + inp.get("species"))
    return {"eras": eras, "events": events, "species": species, "climates": climates, "events_per_era": events_per_era, "species_per_era": species_per_era, "climates_per_era": climates_per_era, "total_marks": total_marks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('eras'))}, {_fmt(inp.get('events'))}, {_fmt(inp.get('species'))}, and {_fmt(inp.get('climates'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per era is {_fmt(res['events_per_era'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per era are the events over the eras, which is {_fmt(res['events_per_era'])}." , f"The species per era are the species over the eras, which is {_fmt(res['species_per_era'])}." , f"The climates per era are the climates over the eras, which is {_fmt(res['climates_per_era'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the events per era times the eras gives {_fmt(_r5(res['events_per_era'] * (inp.get('eras'))))} which is the event count." 
def alt_agrees(inp, res):
    return abs(_r5(res['events_per_era'] * (inp.get('eras'))) - (inp.get('events'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per era {_fmt(res['events_per_era'])}", f"species per era {_fmt(res['species_per_era'])}", f"climates per era {_fmt(res['climates_per_era'])}", f"total marks {_fmt(res['total_marks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'eras': rng.randrange(2, 1001), 'events': rng.randrange(2, 100001), 'species': rng.randrange(2, 100001), 'climates': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["events_per_era"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a events per era above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'eras': 10, 'events': 500, 'species': 200, 'climates': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


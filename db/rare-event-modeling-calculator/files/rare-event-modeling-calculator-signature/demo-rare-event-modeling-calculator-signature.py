"""Demo program for the Rare Event Modeling Calculator Database (rare-event-modeling-calculator-signature).
Run: python3 demo-rare-event-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# rare-event-modeling-calculator-signature record 1: What A Rare Event Modeling Calculator Is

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
    trials = inp.get("trials")
    events = inp.get("events")
    years = inp.get("years")
    models = inp.get("models")
    if not _is_whole(trials) or trials < 2 or trials > 1000000:
        return {"error": "The trial count must be a whole number from two to one million."}
    if not _is_whole(events) or events < 2 or events > 1000:
        return {"error": "The event count must be a whole number from two to one thousand."}
    if not _is_whole(years) or years < 2 or years > 10000:
        return {"error": "The year count must be a whole number from two to ten thousand."}
    if not _is_whole(models) or models < 2 or models > 100:
        return {"error": "The model count must be a whole number from two to one hundred."}
    events_per_trial = _r5(inp.get("events") / inp.get("trials") if inp.get("trials") > 0 else 0)
    trials_per_year = _r5(inp.get("trials") / inp.get("years") if inp.get("years") > 0 else 0)
    models_per_year = _r5(inp.get("models") / inp.get("years") if inp.get("years") > 0 else 0)
    total_cases = _r5(inp.get("trials") + inp.get("events"))
    return {"trials": trials, "events": events, "years": years, "models": models, "events_per_trial": events_per_trial, "trials_per_year": trials_per_year, "models_per_year": models_per_year, "total_cases": total_cases}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('trials'))}, {_fmt(inp.get('events'))}, {_fmt(inp.get('years'))}, and {_fmt(inp.get('models'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per trial is {_fmt(res['events_per_trial'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per trial are the events over the trials, which is {_fmt(res['events_per_trial'])}." , f"The trials per year are the trials over the years, which is {_fmt(res['trials_per_year'])}." , f"The models per year are the models over the years, which is {_fmt(res['models_per_year'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the trials per year times the years gives {_fmt(_r5(res['trials_per_year'] * (inp.get('years'))))} which is the trial count." 
def alt_agrees(inp, res):
    return abs(_r5(res['trials_per_year'] * (inp.get('years'))) - (inp.get('trials'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per trial {_fmt(res['events_per_trial'])}", f"trials per year {_fmt(res['trials_per_year'])}", f"models per year {_fmt(res['models_per_year'])}", f"total cases {_fmt(res['total_cases'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'trials': rng.randrange(2, 1000001), 'events': rng.randrange(2, 1001), 'years': rng.randrange(2, 10001), 'models': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["events_per_trial"] > 0.001:
            over += 1
    return f'100 seeded sets: {over} have a events per trial above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'trials': 10000, 'events': 10, 'years': 100, 'models': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


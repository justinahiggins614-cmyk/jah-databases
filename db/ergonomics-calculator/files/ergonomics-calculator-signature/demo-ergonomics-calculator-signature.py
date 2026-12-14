"""Demo program for the Ergonomics Calculator Database (ergonomics-calculator-signature).
Run: python3 demo-ergonomics-calculator-signature.py
The calculator computes from the numbers given.
"""
# ergonomics-calculator-signature record 1: What An Ergonomics Calculator Is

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
    workers = inp.get("workers")
    if not _is_whole(workers) or workers < 1 or workers > 10000:
        return {"error": "The workers must be a whole number from one to ten thousand."}
    stations = inp.get("stations")
    if not _is_whole(stations) or stations < 1 or stations > 10000:
        return {"error": "The stations must be a whole number from one to ten thousand."}
    incidents = inp.get("incidents")
    if not _is_whole(incidents) or incidents < 0 or incidents > 10000:
        return {"error": "The incidents must be a whole number from zero to ten thousand."}
    if incidents > workers:
        return {"error": "The incidents must not exceed the workers."}
    wps = _r5(workers / stations)
    ir = _r5(incidents / workers * 100)
    spw = _r5(stations / workers)
    sw = _r5(workers - incidents)
    return {"workers": int(workers), "stations": int(stations), "incidents": int(incidents), "workers_per_station": wps, "incident_rate": ir, "stations_per_worker": spw, "safe_workers": sw}
def _inputs_phrase(inp):
    return f"a workplace of {_fmt(inp.get('workers'))} workers at {_fmt(inp.get('stations'))} stations with {_fmt(inp.get('incidents'))} incidents" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The incident rate is {_fmt(inp.get('incidents'))} over {_fmt(inp.get('workers'))} times one hundred, which is {_fmt(res['incident_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The workers per station are {_fmt(inp.get('workers'))} over {_fmt(inp.get('stations'))}, which is {_fmt(res['workers_per_station'])}." , f"The incident rate is {_fmt(inp.get('incidents'))} over {_fmt(inp.get('workers'))} times one hundred, which is {_fmt(res['incident_rate'])}." , f"The safe workers are {_fmt(inp.get('workers'))} minus {_fmt(inp.get('incidents'))}, which is {_fmt(res['safe_workers'])}." ]
def alt_line(inp, res):
    return f"Check the workers the other way: the safe workers plus the incidents are {_fmt(_r5(res['safe_workers'] + res['incidents']))}, which is the workers." 
def alt_agrees(inp, res):
    return abs((res["safe_workers"] + res["incidents"]) - res["workers"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"workers per station {_fmt(res['workers_per_station'])}", f"incident rate {_fmt(res['incident_rate'])}", f"stations per worker {_fmt(res['stations_per_worker'])}", f"safe workers {_fmt(res['safe_workers'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 10001)
        i = rng.randrange(0, w + 1)
        if i / w * 100 > 5:
            over += 1
    return f'100 seeded workplaces: {over} with an incident rate over five percent and {100 - over} at or under five percent.'

inputs = {'workers': 100, 'stations': 120, 'incidents': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


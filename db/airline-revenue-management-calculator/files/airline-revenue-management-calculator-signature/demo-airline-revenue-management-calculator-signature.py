"""Demo program for the Airline Revenue Management Calculator Database (airline-revenue-management-calculator-signature).
Run: python3 demo-airline-revenue-management-calculator-signature.py
The calculator computes from the numbers given.
"""
# airline-revenue-management-calculator-signature record 1: What An Airline Revenue Management Calculator Is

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
    seats = inp.get("seats")
    lf = inp.get("load_factor_pct")
    yld = inp.get("yield_per_rpk")
    dist = inp.get("distance_km")
    flights = inp.get("flights")
    if not _is_whole(seats) or seats < 1 or seats > 1000:
        return {"error": "The seats must be a whole number from one to one thousand."}
    if not _is_num(lf) or lf < 0 or lf > 100:
        return {"error": "The load factor must be a number from zero to one hundred."}
    if not _is_num(yld) or yld < 0.01 or yld > 100:
        return {"error": "The yield must be a number from one hundredth to one hundred."}
    if not _is_num(dist) or dist < 100 or dist > 20000:
        return {"error": "The distance must be a number from one hundred to twenty thousand."}
    if not _is_whole(flights) or flights < 1 or flights > 1000:
        return {"error": "The flights must be a whole number from one to one thousand."}
    passengers = _r5(seats * lf / 100)
    rpk = _r5(passengers * dist)
    rev_flight = _r5(rpk * yld)
    rask = _r5(yld * lf / 100)
    total_rev = _r5(rev_flight * flights)
    return {"seats": int(seats), "load_factor_pct": lf, "yield_per_rpk": yld,
            "distance_km": dist, "flights": int(flights),
            "passengers": passengers, "rpk": rpk,
            "revenue_per_flight": rev_flight, "rask": rask,
            "total_revenue": total_rev}
def _inputs_phrase(inp):
    return f"a flight with {_fmt(inp.get('seats'))} seats at {_fmt(inp.get('load_factor_pct'))} percent load factor over {_fmt(inp.get('distance_km'))} kilometres, flown {_fmt(inp.get('flights'))} times" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The passengers is {_fmt(inp.get('seats'))} times {_fmt(inp.get('load_factor_pct'))} over one hundred, which is {_fmt(res['passengers'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The passengers is {_fmt(inp.get('seats'))} times {_fmt(inp.get('load_factor_pct'))} over one hundred, which is {_fmt(res['passengers'])}." , f"The revenue passenger kilometres is {_fmt(res['passengers'])} times {_fmt(inp.get('distance_km'))}, which is {_fmt(res['rpk'])}." , f"The total revenue is {_fmt(res['revenue_per_flight'])} times {_fmt(inp.get('flights'))}, which is {_fmt(res['total_revenue'])}." ]
def alt_line(inp, res):
    return f"Check the passengers the other way: the revenue passenger kilometres over the distance is {_fmt(_r5(res['rpk'] / res['distance_km']))}, which is the passengers." 
def alt_agrees(inp, res):
    return abs(res["rpk"] / res["distance_km"] - res["passengers"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"passengers {_fmt(res['passengers'])}", f"revenue passenger kilometres {_fmt(res['rpk'])}", f"revenue per flight {_fmt(res['revenue_per_flight'])}", f"revenue per available seat kilometre {_fmt(res['rask'])}", f"total revenue {_fmt(res['total_revenue'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1001)
        if s > 180:
            over += 1
    return f'100 seeded flights: {over} with over one hundred and eighty seats and {100 - over} at or under it.'

inputs = {'seats': 180, 'load_factor_pct': 40, 'yield_per_rpk': 0.12, 'distance_km': 1000, 'flights': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


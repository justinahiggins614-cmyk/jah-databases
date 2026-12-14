"""Demo program for the Hospitality Revenue Management Calculator Database (hospitality-revenue-management-calculator-signature).
Run: python3 demo-hospitality-revenue-management-calculator-signature.py
The calculator computes from the numbers given.
"""
# hospitality-revenue-management-calculator-signature record 1: What A Hospitality Revenue Management Calculator Is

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
    rooms = inp.get("rooms")
    occ = inp.get("occupancy_pct")
    adr = inp.get("adr")
    days = inp.get("days")
    if not _is_whole(rooms) or rooms < 1 or rooms > 10000:
        return {"error": "The rooms must be a whole number from one to ten thousand."}
    if not _is_num(occ) or occ < 0 or occ > 100:
        return {"error": "The occupancy must be a number from zero to one hundred."}
    if not _is_num(adr) or adr < 1 or adr > 10000:
        return {"error": "The average daily rate must be a number from one to ten thousand."}
    if not _is_whole(days) or days < 1 or days > 366:
        return {"error": "The days must be a whole number from one to three hundred and sixty-six."}
    occupied = _r5(rooms * occ / 100 * days)
    revpar = _r5(occ / 100 * adr)
    total_rev = _r5(occupied * adr)
    available = rooms * days
    return {"rooms": int(rooms), "occupancy_pct": occ, "adr": adr,
            "days": int(days), "occupied_room_nights": occupied,
            "revpar": revpar, "total_revenue": total_rev,
            "available_room_nights": available}
def _inputs_phrase(inp):
    return f"a hotel with {_fmt(inp.get('rooms'))} rooms at {_fmt(inp.get('occupancy_pct'))} percent occupancy and {_fmt(inp.get('adr'))} a night for {_fmt(inp.get('days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The occupied room nights is {_fmt(inp.get('rooms'))} times {_fmt(inp.get('occupancy_pct'))} over one hundred times {_fmt(inp.get('days'))}, which is {_fmt(res['occupied_room_nights'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The occupied room nights is {_fmt(inp.get('rooms'))} times {_fmt(inp.get('occupancy_pct'))} over one hundred times {_fmt(inp.get('days'))}, which is {_fmt(res['occupied_room_nights'])}." , f"The revenue per available room is {_fmt(inp.get('occupancy_pct'))} over one hundred times {_fmt(inp.get('adr'))}, which is {_fmt(res['revpar'])}." , f"The total revenue is {_fmt(res['occupied_room_nights'])} times {_fmt(inp.get('adr'))}, which is {_fmt(res['total_revenue'])}." ]
def alt_line(inp, res):
    return f"Check the revenue the other way: the total revenue over the available room nights is {_fmt(_r5(res['total_revenue'] / res['available_room_nights']))}, which is the revenue per available room." 
def alt_agrees(inp, res):
    return abs(res["total_revenue"] / res["available_room_nights"] - res["revpar"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"occupied room nights {_fmt(res['occupied_room_nights'])}", f"revenue per available room {_fmt(res['revpar'])}", f"total revenue {_fmt(res['total_revenue'])}", f"available room nights {_fmt(res['available_room_nights'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 10001)
        if r > 100:
            over += 1
    return f'100 seeded hotels: {over} with over one hundred rooms and {100 - over} at or under it.'

inputs = {'rooms': 100, 'occupancy_pct': 35, 'adr': 120, 'days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


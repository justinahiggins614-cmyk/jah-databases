"""Demo program for the Museum Collection Capacity Calculator Database (museum-collection-capacity-calculator-signature).
Run: python3 demo-museum-collection-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# museum-collection-capacity-calculator-signature record 1: What A Museum Collection Capacity Calculator Is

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
    items = inp.get("items")
    if not _is_whole(items) or items < 1 or items > 1000000:
        return {"error": "The items must be a whole number from one to one million."}
    rooms = inp.get("rooms")
    if not _is_whole(rooms) or rooms < 1 or rooms > 1000:
        return {"error": "The rooms must be a whole number from one to one thousand."}
    area_sqm = inp.get("area_sqm")
    if not _is_num(area_sqm) or area_sqm < 10 or area_sqm > 100000:
        return {"error": "The area in square metres must be a number from ten to one hundred thousand."}
    ipr = _r5(items / rooms)
    ips = _r5(items / area_sqm)
    apr = _r5(area_sqm / rooms)
    api = _r5(area_sqm / items)
    return {"items": int(items), "rooms": int(rooms), "area_sqm": area_sqm, "items_per_room": ipr, "items_per_sqm": ips, "area_per_room": apr, "area_per_item": api}
def _inputs_phrase(inp):
    return f"a collection of {_fmt(inp.get('items'))} items in {_fmt(inp.get('rooms'))} rooms over {_fmt(inp.get('area_sqm'))} square metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The items per room are {_fmt(inp.get('items'))} over {_fmt(inp.get('rooms'))}, which is {_fmt(res['items_per_room'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The items per room are {_fmt(inp.get('items'))} over {_fmt(inp.get('rooms'))}, which is {_fmt(res['items_per_room'])}." , f"The items per square metre are {_fmt(inp.get('items'))} over {_fmt(inp.get('area_sqm'))}, which is {_fmt(res['items_per_sqm'])}." , f"The area per room is {_fmt(inp.get('area_sqm'))} over {_fmt(inp.get('rooms'))}, which is {_fmt(res['area_per_room'])}." ]
def alt_line(inp, res):
    return f"Check the items the other way: the items per square metre times the area are {_fmt(_r5(res['items_per_sqm'] * res['area_sqm']))}, which is the items." 
def alt_agrees(inp, res):
    return abs(res["items_per_sqm"] * res["area_sqm"] - res["items"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"items per room {_fmt(res['items_per_room'])}", f"items per square metre {_fmt(res['items_per_sqm'])}", f"area per room {_fmt(res['area_per_room'])}", f"area per item {_fmt(res['area_per_item'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(1, 1000001)
        r = rng.randrange(1, 1001)
        if i / r > 500:
            over += 1
    return f'100 seeded collections: {over} with over five hundred items per room and {100 - over} at or under five hundred.'

inputs = {'items': 10000, 'rooms': 20, 'area_sqm': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


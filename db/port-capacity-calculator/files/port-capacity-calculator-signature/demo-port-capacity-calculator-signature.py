"""Demo program for the Port Capacity Calculator Database (port-capacity-calculator-signature).
Run: python3 demo-port-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# port-capacity-calculator-signature record 1: What A Port Capacity Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    berths = inp.get("berths")
    turnaround = inp.get("turnaround_days")
    ships = inp.get("ships_per_year")
    teu = inp.get("teu_per_ship")
    if not _is_whole(berths) or berths < 1 or berths > 20:
        return {"error": "The berths must be a whole number from one to twenty."}
    if not _is_whole(turnaround) or turnaround < 1 or turnaround > 30:
        return {"error": "The turnaround must be a whole number from one to thirty."}
    if not _is_whole(ships) or ships < 0 or ships > 10000:
        return {"error": "The ships a year must be a whole number from zero to ten thousand."}
    if not _is_whole(teu) or teu < 1 or teu > 5000:
        return {"error": "The containers per ship must be a whole number from one to five thousand."}
    berths = int(berths)
    turnaround = int(turnaround)
    ships = int(ships)
    teu = int(teu)
    capacity_ships = _r5(berths * 365 / turnaround)
    capacity_teu = _r5(capacity_ships * teu)
    utilization = _r5(ships / capacity_ships * 100)
    return {"berths": berths, "turnaround_days": turnaround, "ships_per_year": ships,
            "teu_per_ship": teu, "capacity_ships": capacity_ships,
            "capacity_teu": capacity_teu, "utilization_percent": utilization}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('berths'))} berths with a turnaround of {_fmt(inp.get('turnaround_days'))} days, "
            f"{_fmt(inp.get('ships_per_year'))} ships a year, and {_fmt(inp.get('teu_per_ship'))} containers per ship")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The capacity is the berths times three hundred and sixty-five over the turnaround, "
            f"which is {_fmt(res['berths'])} times three hundred and sixty-five over "
            f"{_fmt(res['turnaround_days'])}, which is {_fmt(res['capacity_ships'])} ships a year.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The capacity in ships is {_fmt(inp.get('berths'))} times three hundred and sixty-five over {_fmt(inp.get('turnaround_days'))}, which is {_fmt(res['capacity_ships'])} ships a year.",
            f"The capacity in containers is {_fmt(res['capacity_ships'])} times {_fmt(inp.get('teu_per_ship'))}, which is {_fmt(res['capacity_teu'])} containers a year.",
            f"The utilisation is {_fmt(inp.get('ships_per_year'))} over {_fmt(res['capacity_ships'])} times one hundred, which is {_fmt(res['utilization_percent'])} percent."]

def alt_line(inp, res):
    return (f"Work it from the ships: {_fmt(res['ships_per_year'])} over {_fmt(res['capacity_ships'])} "
            f"times one hundred is {_fmt(res['utilization_percent'])}, the utilisation in percent.")

def alt_agrees(inp, res):
    return _r5(res["ships_per_year"] / res["capacity_ships"] * 100) == res["utilization_percent"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"capacity {_fmt(res['capacity_ships'])} ships a year",
            f"capacity {_fmt(res['capacity_teu'])} containers a year",
            f"utilisation {_fmt(res['utilization_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        berths = rng.randrange(1, 11)
        turnaround = rng.randrange(1, 8)
        ships = rng.randrange(0, 1001)
        capacity = _r5(berths * 365 / turnaround)
        if _r5(ships / capacity * 100) > 80:
            over += 1
    return f"100 seeded ports: {over} with a utilisation over eighty percent and {100 - over} at or under it."

inputs = {'berths': 4, 'turnaround_days': 2, 'ships_per_year': 500, 'teu_per_ship': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


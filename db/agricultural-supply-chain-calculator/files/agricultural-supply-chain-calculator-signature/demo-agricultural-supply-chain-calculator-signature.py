"""Demo program for the Agricultural Supply Chain Calculator Database (agricultural-supply-chain-calculator-signature).
Run: python3 demo-agricultural-supply-chain-calculator-signature.py
The calculator computes from the numbers given.
"""
# agricultural-supply-chain-calculator-signature record 1: What An Agricultural Supply Chain Calculator Is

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
    farms = inp.get("farms")
    yld = inp.get("yield_t")
    loss = inp.get("loss_pct")
    dist = inp.get("distance_km")
    if not _is_whole(farms) or farms < 1 or farms > 10000:
        return {"error": "The farms must be a whole number from one to ten thousand."}
    if not _is_num(yld) or yld < 0 or yld > 1000:
        return {"error": "The yield must be a number from zero to one thousand."}
    if not _is_num(loss) or loss < 0 or loss > 100:
        return {"error": "The loss must be a number from zero to one hundred."}
    if not _is_num(dist) or dist < 0 or dist > 10000:
        return {"error": "The distance must be a number from zero to ten thousand."}
    total = _r5(farms * yld)
    delivered = _r5(total * (1 - loss / 100))
    lost = _r5(total - delivered)
    cost = _r5(delivered * dist * 0.05)
    return {"farms": int(farms), "yield_t": yld, "loss_pct": loss, "distance_km": dist,
            "total_t": total, "delivered_t": delivered, "lost_t": lost,
            "transport_cost": cost}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('farms'))} farms at {_fmt(inp.get('yield_t'))} tonnes each, {_fmt(inp.get('loss_pct'))} loss, over {_fmt(inp.get('distance_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The delivered is the total times one minus the loss over one hundred, which is {_fmt(res['delivered_t'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('farms'))} times {_fmt(inp.get('yield_t'))}, which is {_fmt(res['total_t'])}." , f"The delivered is {_fmt(res['total_t'])} times one minus {_fmt(inp.get('loss_pct'))} over one hundred, which is {_fmt(res['delivered_t'])}." , f"The lost is {_fmt(res['total_t'])} minus {_fmt(res['delivered_t'])}, which is {_fmt(res['lost_t'])}." ]
def alt_line(inp, res):
    return f"Check the cost the other way: the delivered times the distance times five hundredths is {_fmt(_r5(res['delivered_t'] * inp.get('distance_km') * 0.05))}, which is the transport cost." 
def alt_agrees(inp, res):
    return abs(res["transport_cost"] - res["delivered_t"] * inp["distance_km"] * 0.05) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total_t'])}", f"delivered {_fmt(res['delivered_t'])}", f"lost {_fmt(res['lost_t'])}", f"transport cost {_fmt(res['transport_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 10001)
        y = rng.randrange(0, 10001) / 10
        l = rng.randrange(0, 1001) / 10
        if f * y * (1 - l / 100) > 5000:
            over += 1
    return f'100 seeded chains: {over} with a delivered total over five thousand and {100 - over} at or under it.'

inputs = {'farms': 20, 'yield_t': 50, 'loss_pct': 10, 'distance_km': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


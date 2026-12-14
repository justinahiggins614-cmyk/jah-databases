"""Demo program for the Neuro-Symbolic Computing Calculator Database (neuro-symbolic-computing-calculator-signature).
Run: python3 demo-neuro-symbolic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# neuro-symbolic-computing-calculator-signature record 1: What A Neuro-Symbolic Computing Calculator Is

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
    neurons = inp.get("neurons")
    symbols = inp.get("symbols")
    bindings = inp.get("bindings")
    if not _is_whole(neurons) or neurons < 100 or neurons > 10000000:
        return {"error": "The neurons must be a whole number from one hundred to ten million."}
    if not _is_whole(symbols) or symbols < 10 or symbols > 100000:
        return {"error": "The symbols must be a whole number from ten to one hundred thousand."}
    if not _is_whole(bindings) or bindings < 1 or bindings > 10000:
        return {"error": "The bindings must be a whole number from one to ten thousand."}
    total = _r5(neurons + symbols * bindings)
    per_symbol = _r5(total / symbols)
    ratio = _r5(bindings / symbols * 100)
    share = _r5(neurons / total * 100)
    return {"neurons": neurons, "symbols": symbols, "bindings": bindings,
            "total_units": total, "units_per_symbol": per_symbol,
            "binding_ratio": ratio, "neuron_share": share}
def _inputs_phrase(inp):
    return f"a network with {_fmt(inp.get('neurons'))} neurons, {_fmt(inp.get('symbols'))} symbols, and {_fmt(inp.get('bindings'))} bindings" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total units are {_fmt(inp.get('neurons'))} plus {_fmt(inp.get('symbols'))} times {_fmt(inp.get('bindings'))}, which is {_fmt(res['total_units'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total units are {_fmt(inp.get('neurons'))} plus {_fmt(inp.get('symbols'))} times {_fmt(inp.get('bindings'))}, which is {_fmt(res['total_units'])}." , f"The units per symbol are {_fmt(res['total_units'])} over {_fmt(inp.get('symbols'))}, which is {_fmt(res['units_per_symbol'])}." , f"The binding ratio is {_fmt(inp.get('bindings'))} over {_fmt(inp.get('symbols'))} times one hundred, which is {_fmt(res['binding_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the bindings the other way: the total units minus the neurons is {_fmt(_r5(res['total_units'] - res['neurons']))}, which is the symbols times the bindings." 
def alt_agrees(inp, res):
    return abs(res["symbols"] * res["bindings"] - (res["total_units"] - res["neurons"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total units {_fmt(res['total_units'])}", f"units per symbol {_fmt(res['units_per_symbol'])}", f"binding ratio {_fmt(res['binding_ratio'])}", f"neuron share {_fmt(res['neuron_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"neurons": rng.randrange(100, 10000001), "symbols": rng.randrange(10, 100001), "bindings": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if res["total_units"] > 10000000:
            over += 1
    return f'100 seeded neuro-symbolic computing calculators: {over} over ten million units and {100 - over} at or under ten million units.'

inputs = {'neurons': 100000, 'symbols': 1000, 'bindings': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


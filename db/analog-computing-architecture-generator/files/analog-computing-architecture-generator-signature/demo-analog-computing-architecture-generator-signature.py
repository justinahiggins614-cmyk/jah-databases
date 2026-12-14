"""Demo program for the Analog Computing Architecture Generator Database (analog-computing-architecture-generator-signature).
Run: python3 demo-analog-computing-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# analog-computing-architecture-generator-signature record 1: What An Analog Computing Architecture Generator Is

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
    nodes = inp.get("nodes")
    signals = inp.get("signals")
    amplifiers = inp.get("amplifiers")
    stages = inp.get("stages")
    if not _is_whole(nodes) or nodes < 2 or nodes > 1000:
        return {"error": "The node count must be a whole number from two to one thousand."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    if not _is_whole(amplifiers) or amplifiers < 2 or amplifiers > 10000:
        return {"error": "The amplifier count must be a whole number from two to ten thousand."}
    if not _is_whole(stages) or stages < 2 or stages > 1000:
        return {"error": "The stage count must be a whole number from two to one thousand."}
    signals_per_node = _r5(inp.get("signals") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    amplifiers_per_node = _r5(inp.get("amplifiers") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    stages_per_node = _r5(inp.get("stages") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    total_elements = _r5(inp.get("signals") + inp.get("amplifiers"))
    return {"nodes": nodes, "signals": signals, "amplifiers": amplifiers, "stages": stages, "signals_per_node": signals_per_node, "amplifiers_per_node": amplifiers_per_node, "stages_per_node": stages_per_node, "total_elements": total_elements}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('nodes'))}, {_fmt(inp.get('signals'))}, {_fmt(inp.get('amplifiers'))}, and {_fmt(inp.get('stages'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signals per node is {_fmt(res['signals_per_node'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signals per node are the signals over the nodes, which is {_fmt(res['signals_per_node'])}." , f"The amplifiers per node are the amplifiers over the nodes, which is {_fmt(res['amplifiers_per_node'])}." , f"The stages per node are the stages over the nodes, which is {_fmt(res['stages_per_node'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the signals per node times the nodes gives {_fmt(_r5(res['signals_per_node'] * (inp.get('nodes'))))} which is the signal count." 
def alt_agrees(inp, res):
    return abs(_r5(res['signals_per_node'] * (inp.get('nodes'))) - (inp.get('signals'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signals per node {_fmt(res['signals_per_node'])}", f"amplifiers per node {_fmt(res['amplifiers_per_node'])}", f"stages per node {_fmt(res['stages_per_node'])}", f"total elements {_fmt(res['total_elements'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'nodes': rng.randrange(2, 1001), 'signals': rng.randrange(2, 100001), 'amplifiers': rng.randrange(2, 10001), 'stages': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["signals_per_node"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a signals per node above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'nodes': 50, 'signals': 500, 'amplifiers': 100, 'stages': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


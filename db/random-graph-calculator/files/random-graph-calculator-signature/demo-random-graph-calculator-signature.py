"""Demo program for the Random Graph Calculator Database (random-graph-calculator-signature).
Run: python3 demo-random-graph-calculator-signature.py
The calculator computes from the numbers given.
"""
# random-graph-calculator-signature record 1: What A Random Graph Calculator Is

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
    nodes = inp.get('nodes')
    if not _is_whole(nodes) or nodes < 2 or nodes > 1000:
        return {"error": 'The nodes must be a whole number from two to one thousand.'}
    probability = inp.get('probability')
    if not _is_num(probability) or probability < 0.01 or probability > 1:
        return {"error": 'The probability must be a number from one hundredth to one.'}
    trials = inp.get('trials')
    if not _is_whole(trials) or trials < 1 or trials > 100:
        return {"error": 'The trials must be a whole number from one to one hundred.'}
    mx = nodes * (nodes - 1) // 2
    exp_e = _r5(probability * mx)
    exp_d = _r5(probability * (nodes - 1))
    iso = _r5(nodes * (1 - probability) ** (nodes - 1))
    thr = _r5(math.log(nodes) / nodes)
    return {"nodes": int(nodes), "probability": probability,
            "trials": int(trials), "expected_edges": exp_e,
            "expected_degree": exp_d, "isolated_estimate": iso,
            "connected_threshold": thr}
def _inputs_phrase(inp):
    return f"a random graph of {_fmt(inp.get('nodes'))} nodes, probability {_fmt(inp.get('probability'))}, and {_fmt(inp.get('trials'))} trials" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected edges are the probability times the maximum edges, which is {_fmt(res['expected_edges'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected edges are {_fmt(inp.get('probability'))} times the maximum edges, which is {_fmt(res['expected_edges'])}." , f"The expected degree is {_fmt(inp.get('probability'))} times the nodes minus one, which is {_fmt(res['expected_degree'])}." , f"The connected threshold is the log of the nodes over the nodes, which is {_fmt(res['connected_threshold'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the expected degree times the nodes over two is {_fmt(_r5(res['expected_degree'] * res['nodes'] / 2))}, which is the expected edges." 
def alt_agrees(inp, res):
    return abs(res["expected_degree"] * res["nodes"] / 2 - res["expected_edges"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected edges {_fmt(res['expected_edges'])}", f"expected degree {_fmt(res['expected_degree'])}", f"isolated estimate {_fmt(res['isolated_estimate'])}", f"connected threshold {_fmt(res['connected_threshold'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nodes = rng.randrange(2, 1001)
        probability = rng.randrange(1, 101) / 100
        trials = rng.randrange(1, 101)
        r = calc_compute(dict(nodes=nodes, probability=probability, trials=trials))
        if r.get('expected_edges', 0) > 19.0:
            over += 1
    return f'100 seeded random Graph Calculators: {over} with a expected edges over {_fmt(19.0)} and {100 - over} at or under it.'

inputs = {'nodes': 20, 'probability': 0.1, 'trials': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


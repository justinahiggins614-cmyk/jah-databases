"""Demo program for the Syntax Tree Calculator Database (syntax-tree-calculator-signature).
Run: python3 demo-syntax-tree-calculator-signature.py
The calculator computes from the numbers given.
"""
# syntax-tree-calculator-signature record 1: What A Syntax Tree Calculator Is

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
    words = inp.get("words")
    if not _is_whole(words) or words < 1 or words > 1000:
        return {"error": "The words must be a whole number from one to one thousand."}
    nodes = inp.get("nodes")
    if not _is_whole(nodes) or nodes < 1 or nodes > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    depth = inp.get("depth")
    if not _is_whole(depth) or depth < 1 or depth > 100:
        return {"error": "The depth must be a whole number from one to one hundred."}
    if nodes < words:
        return {"error": "The nodes must be at least the words."}
    npw = _r5(nodes / words)
    npd = _r5(nodes / depth)
    dpw = _r5(depth / words)
    internal = _r5(nodes - words)
    return {"words": int(words), "nodes": int(nodes), "depth": int(depth), "nodes_per_word": npw, "nodes_per_depth": npd, "depth_per_word": dpw, "internal_nodes": internal}
def _inputs_phrase(inp):
    return f"a sentence of {_fmt(inp.get('words'))} words with {_fmt(inp.get('nodes'))} nodes and a depth of {_fmt(inp.get('depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The nodes per word are {_fmt(inp.get('nodes'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['nodes_per_word'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The nodes per word are {_fmt(inp.get('nodes'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['nodes_per_word'])}." , f"The nodes per depth are {_fmt(inp.get('nodes'))} over {_fmt(inp.get('depth'))}, which is {_fmt(res['nodes_per_depth'])}." , f"The internal nodes are {_fmt(inp.get('nodes'))} minus {_fmt(inp.get('words'))}, which is {_fmt(res['internal_nodes'])}." ]
def alt_line(inp, res):
    return f"Check the nodes the other way: the internal nodes plus the words are {_fmt(_r5(res['internal_nodes'] + res['words']))}, which is the nodes." 
def alt_agrees(inp, res):
    return abs((res["internal_nodes"] + res["words"]) - res["nodes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"nodes per word {_fmt(res['nodes_per_word'])}", f"nodes per depth {_fmt(res['nodes_per_depth'])}", f"depth per word {_fmt(res['depth_per_word'])}", f"internal nodes {_fmt(res['internal_nodes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 1001)
        n = w + rng.randrange(0, 10001 - w)
        if n / w > 2:
            over += 1
    return f'100 seeded sentences: {over} with over two nodes per word and {100 - over} at or under two.'

inputs = {'words': 20, 'nodes': 40, 'depth': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


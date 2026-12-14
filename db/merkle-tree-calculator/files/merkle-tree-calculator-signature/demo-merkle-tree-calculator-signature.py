"""Demo program for the Merkle Tree Calculator Database (merkle-tree-calculator-signature).
Run: python3 demo-merkle-tree-calculator-signature.py
The calculator computes from the numbers given.
"""
# merkle-tree-calculator-signature record 1: What A Merkle Tree Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    leaves = inp.get("leaves")
    hbits = inp.get("hash_bits")
    if not _is_whole(leaves) or leaves < 1 or leaves > 1024:
        return {"error": "The leaves must be a whole number from one to one thousand and twenty-four."}
    if not _is_whole(hbits) or hbits < 8 or hbits > 256:
        return {"error": "The hash bits must be a whole number from eight to two hundred and fifty-six."}
    leaves = int(leaves)
    hbits = int(hbits)
    levels = 0 if leaves == 1 else (leaves - 1).bit_length()
    padded = 2 ** levels
    return {"leaves": leaves, "hash_bits": hbits, "levels": levels,
            "padded_leaves": padded, "total_nodes": 2 * padded - 1,
            "proof_length": levels, "root_bytes": hbits // 8}

def _inputs_phrase(inp):
    return (f"a tree of {_fmt(inp.get('leaves'))} leaves with a hash of "
            f"{_fmt(inp.get('hash_bits'))} bits")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The padded leaves are two to the power of the levels, "
            f"which is {_fmt(res['padded_leaves'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The levels are the base-two logarithm of the leaves, rounded up, which is {_fmt(res['levels'])}.",
            f"The padded leaves are two to the power of the levels, which is {_fmt(res['padded_leaves'])}.",
            f"The nodes are twice the padded leaves minus one, which is {_fmt(res['total_nodes'])}."]

def alt_line(inp, res):
    return (f"Check the nodes the other way: the padded leaves plus the padded "
            f"leaves minus one is the same node count.")

def alt_agrees(inp, res):
    return res["total_nodes"] == 2 * res["padded_leaves"] - 1 and res["padded_leaves"] == 2 ** res["levels"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"levels {_fmt(res['levels'])}",
            f"padded leaves {_fmt(res['padded_leaves'])}",
            f"total nodes {_fmt(res['total_nodes'])}",
            f"proof length {_fmt(res['proof_length'])}",
            f"root bytes {_fmt(res['root_bytes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        leaves = rng.randrange(1, 1025)
        hbits = rng.randrange(8, 257)
        res = calc_compute({"leaves": leaves, "hash_bits": hbits})
        if "error" not in res and res["levels"] > 5:
            over += 1
    return f"100 seeded trees: {over} with more than five levels and {100 - over} at or under it."

inputs = {'leaves': 8, 'hash_bits': 256}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


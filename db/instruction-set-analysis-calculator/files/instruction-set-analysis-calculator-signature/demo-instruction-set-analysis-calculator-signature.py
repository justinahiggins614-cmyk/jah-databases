"""Demo program for the Instruction Set Analysis Calculator Database (instruction-set-analysis-calculator-signature).
Run: python3 demo-instruction-set-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# instruction-set-analysis-calculator-signature record 1: What An Instruction Set Analysis Calculator Is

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
    inst = inp.get("instructions")
    bits = inp.get("opcode_bits")
    regs = inp.get("registers")
    if not _is_whole(inst) or inst < 100 or inst > 1000000:
        return {"error": "The instructions must be a whole number from one hundred to one million."}
    if not _is_whole(bits) or bits < 1 or bits > 32:
        return {"error": "The opcode bits must be a whole number from one to thirty-two."}
    if not _is_whole(regs) or regs < 1 or regs > 256:
        return {"error": "The registers must be a whole number from one to two hundred and fifty-six."}
    space = 2 ** bits
    per_reg = _r5(space / regs)
    total_bits = _r5(bits + math.log2(regs))
    util = _r5(inst / space * 100)
    return {"instructions": inst, "opcode_bits": bits, "registers": regs,
            "opcode_space": space, "opcode_per_register": per_reg,
            "total_bits": total_bits, "utilization": util}
def _inputs_phrase(inp):
    return f"a set with {_fmt(inp.get('instructions'))} instructions, {_fmt(inp.get('opcode_bits'))} opcode bits, and {_fmt(inp.get('registers'))} registers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The opcode space is two to the {_fmt(inp.get('opcode_bits'))}, which is {_fmt(res['opcode_space'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The opcode space is two to the {_fmt(inp.get('opcode_bits'))}, which is {_fmt(res['opcode_space'])}." , f"The opcodes per register are {_fmt(res['opcode_space'])} over {_fmt(inp.get('registers'))}, which is {_fmt(res['opcode_per_register'])}." , f"The total bits are {_fmt(inp.get('opcode_bits'))} plus log base two of {_fmt(inp.get('registers'))}, which is {_fmt(res['total_bits'])}." ]
def alt_line(inp, res):
    return f"Check the opcodes per register the other way: the opcode space over the registers is {_fmt(_r5(res['opcode_space'] / res['registers']))}, which is the opcodes per register." 
def alt_agrees(inp, res):
    return abs(res["opcode_per_register"] - res["opcode_space"] / res["registers"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"opcode space {_fmt(res['opcode_space'])}", f"opcodes per register {_fmt(res['opcode_per_register'])}", f"total bits {_fmt(res['total_bits'])}", f"utilisation {_fmt(res['utilization'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"instructions": rng.randrange(100, 1000001), "opcode_bits": rng.randrange(1, 33), "registers": rng.randrange(1, 257)}
        res = calc_compute(inp)
        if res["opcode_space"] > 1000000:
            over += 1
    return f'100 seeded instruction set analysis calculators: {over} over one million opcodes of space and {100 - over} at or under one million opcodes of space.'

inputs = {'instructions': 10000, 'opcode_bits': 8, 'registers': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


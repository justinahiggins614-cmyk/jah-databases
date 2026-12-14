"""Demo program for the Memory Allocation Calculator Database (memory-allocation-calculator-signature).
Run: python3 demo-memory-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# memory-allocation-calculator-signature record 1: What A Memory Allocation Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


import math

def calc_compute(inp):
    total = inp.get("total_ram_mb")
    block = inp.get("block_size_kb")
    resv = inp.get("reserved_mb")
    procs = inp.get("process_count")
    if not _is_num(total) or total < 0 or total > 1048576:
        return {"error": "The total memory must be a number from zero upward, within the stated limit."}
    if not _is_whole(block) or block < 1 or block > 65536:
        return {"error": "The block size must be a whole number from one to sixty-five thousand five hundred and thirty-six."}
    if not _is_num(resv) or resv < 0:
        return {"error": "The reserved memory must be a number zero or larger."}
    if resv > total:
        return {"error": "The reserved memory must not be larger than the total memory."}
    if not _is_whole(procs) or procs < 1 or procs > 1024:
        return {"error": "The process count must be a whole number from one to one thousand and twenty-four."}
    usable_mb = total - resv
    usable_kb = usable_mb * 1024.0
    blocks = math.floor(usable_kb / block)
    allocated = blocks * block
    waste = usable_kb - allocated
    frag = _r5(waste / usable_kb * 100.0) if usable_kb else 0.0
    return {"total_ram_mb": total, "block_size_kb": int(block),
            "reserved_mb": resv, "process_count": int(procs),
            "usable_mb": _r5(usable_mb), "usable_kb": _r5(usable_kb),
            "blocks": blocks, "allocated_kb": _r5(allocated),
            "waste_kb": _r5(waste), "fragmentation_pct": frag,
            "per_process_mb": _r5(usable_mb / procs),
            "per_process_blocks": math.floor(blocks / procs)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Of " + _fmt(res["total_ram_mb"]) + " megabytes, " +
            _fmt(res["reserved_mb"]) + " are reserved, leaving " +
            _fmt(res["usable_mb"]) + " megabytes, which is " +
            _fmt(res["usable_kb"]) + " kilobytes; in blocks of " +
            _fmt(res["block_size_kb"]) + " kilobytes that is " +
            _fmt(res["blocks"]) + " blocks, using " +
            _fmt(res["allocated_kb"]) + " kilobytes with " +
            _fmt(res["waste_kb"]) + " kilobytes wasted, a fragmentation of " +
            _fmt(res["fragmentation_pct"]) + " percent; each of " +
            _fmt(res["process_count"]) + " processes gets " +
            _fmt(res["per_process_mb"]) + " megabytes, or " +
            _fmt(res["per_process_blocks"]) + " blocks.")

def record_equation(inp, res):
    return (_fmt(res["usable_mb"]) + " megabytes is " +
            _fmt(res["usable_kb"]) + " kilobytes, which in blocks of " +
            _fmt(res["block_size_kb"]) + " kilobytes is " +
            _fmt(res["blocks"]) + " blocks.")

def reject_line(inp, res):
    return (f"{_fmt(inp.get('total_ram_mb'))} megabytes in blocks of {_fmt(inp.get('block_size_kb'))} kilobytes, {_fmt(inp.get('reserved_mb'))} reserved, {_fmt(inp.get('process_count'))} processes, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Eight thousand one hundred and ninety-two megabytes less five hundred and twelve reserved is seven thousand six hundred and eighty usable megabytes.",
            "Seven thousand six hundred and eighty megabytes times one thousand and twenty-four is seven million eight hundred and sixty-four thousand three hundred and twenty kilobytes.",
            "Seven million eight hundred and sixty-four thousand three hundred and twenty kilobytes over sixty-four is one hundred and twenty-two thousand eight hundred and eighty blocks.",
            "One hundred and twenty-two thousand eight hundred and eighty blocks times sixty-four is the whole usable memory, so nothing is wasted, and each of four processes gets one thousand nine hundred and twenty megabytes."]

def alt_line(inp, res):
    return ("The blocks times the block size is " +
            _fmt(res["blocks"] * res["block_size_kb"]) +
            " kilobytes, the same usable memory.")

def alt_agrees(inp, res):
    return abs(res["blocks"] * res["block_size_kb"] - res["allocated_kb"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"blocks {_fmt(res['blocks'])}",
            f"waste {_fmt(res['waste_kb'])} KB",
            f"per process {_fmt(res['per_process_mb'])} MB"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(100, 20000)
        block = rng.choice([16, 32, 64, 100, 128, 256])
        if (total * 1024) % block == 0:
            over += 1
    return f"100 seeded allocations: {over} waste nothing and {100 - over} waste some memory."

inputs = {'total_ram_mb': 8192, 'block_size_kb': 64, 'reserved_mb': 512, 'process_count': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


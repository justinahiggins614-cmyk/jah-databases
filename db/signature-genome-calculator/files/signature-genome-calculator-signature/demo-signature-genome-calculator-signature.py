"""Demo program for the Signature Genome Calculator Database (signature-genome-calculator-signature).
Run: python3 demo-signature-genome-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-genome-calculator-signature record 1: What A Signature Genome Calculator Is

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

def calc_compute(inp):
    seq = inp.get("sequence")
    genes = inp.get("genes")
    if not isinstance(seq, str) or len(seq) == 0 or len(seq) > 1000:
        return {"error": "The sequence must be a non-empty text of at most one thousand letters."}
    if any(ch not in "ACGT" for ch in seq):
        return {"error": "The sequence must hold only the letters A, C, G, and T."}
    if not _is_whole(genes) or genes < 0:
        return {"error": "The gene count must be a whole number that is not negative."}
    n = len(seq)
    a = seq.count("A")
    c = seq.count("C")
    g = seq.count("G")
    t = seq.count("T")
    gc = g + c
    bpg = _r5(n / genes) if genes > 0 else 0.0
    return {"sequence": seq, "genes": int(genes), "length": n, "a_count": a,
            "c_count": c, "g_count": g, "t_count": t, "gc_count": gc,
            "gc_percent": _r5(gc * 100.0 / n), "at_count": a + t,
            "bases_per_gene": bpg}

def _inputs_phrase(inp):
    return (f"the sequence {_fmt(inp.get('sequence'))} over {_fmt(inp.get('genes'))} genes")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The GC content is {_fmt(res['gc_count'])} of {_fmt(res['length'])} bases, "
            f"which is {_fmt(res['gc_percent'])} percent, over {_fmt(res['genes'])} genes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = [f"The counts are A {_fmt(res['a_count'])}, C {_fmt(res['c_count'])}, G {_fmt(res['g_count'])}, and T {_fmt(res['t_count'])}.",
             f"The GC count is {_fmt(res['g_count'])} plus {_fmt(res['c_count'])}, which is {_fmt(res['gc_count'])}.",
             f"The GC content is {_fmt(res['gc_count'])} over {_fmt(res['length'])} times one hundred, which is {_fmt(res['gc_percent'])}."]
    if res["genes"] > 0:
        lines.append(f"The bases per gene are {_fmt(res['length'])} over {_fmt(res['genes'])}, which is {_fmt(res['bases_per_gene'])}.")
    else:
        lines.append("With no genes there are no bases per gene to count.")
    return lines

def alt_line(inp, res):
    return (f"Add the four counts: {_fmt(res['a_count'])} plus {_fmt(res['c_count'])} plus "
            f"{_fmt(res['g_count'])} plus {_fmt(res['t_count'])} is "
            f"{_fmt(res['a_count'] + res['c_count'] + res['g_count'] + res['t_count'])}, the length.")

def alt_agrees(inp, res):
    return res["a_count"] + res["c_count"] + res["g_count"] + res["t_count"] == res["length"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"length {_fmt(res['length'])}",
            f"A {_fmt(res['a_count'])}",
            f"C {_fmt(res['c_count'])}",
            f"G {_fmt(res['g_count'])}",
            f"T {_fmt(res['t_count'])}",
            f"GC {_fmt(res['gc_count'])}",
            f"GC content {_fmt(res['gc_percent'])}",
            f"genes {_fmt(res['genes'])}",
            f"bases per gene {_fmt(res['bases_per_gene'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(8, 21)
        seq = "".join(rng.choice("ACGT") for _ in range(L))
        gc = seq.count("G") + seq.count("C")
        if gc * 100.0 / L > 50:
            over += 1
    return f"100 seeded textbook genomes: {over} with a GC content over fifty percent and {100 - over} at or under it."

inputs = {'sequence': 'ACGTACGTACGTACGTACGT', 'genes': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


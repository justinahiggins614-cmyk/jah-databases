"""Demo program for the Information Retrieval Calculator Database (information-retrieval-calculator-signature).
Run: python3 demo-information-retrieval-calculator-signature.py
The calculator computes from the numbers given.
"""
# information-retrieval-calculator-signature record 1: What An Information Retrieval Calculator Is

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
    ret = inp.get("retrieved")
    rr = inp.get("relevant_retrieved")
    tot = inp.get("relevant_total")
    if not _is_whole(ret) or ret < 1 or ret > 100000:
        return {"error": "The retrieved documents must be a whole number from one to one hundred thousand."}
    if not _is_whole(rr) or rr < 0 or rr > 100000 or rr > ret:
        return {"error": "The relevant retrieved documents must be a whole number from zero to the retrieved documents."}
    if not _is_whole(tot) or tot < 1 or tot > 100000 or tot < rr:
        return {"error": "The relevant total documents must be a whole number from the relevant retrieved to one hundred thousand."}
    p = _r5(rr / ret)
    r = _r5(rr / tot)
    f1 = _r5(2 * p * r / (p + r)) if (p + r) > 0 else 0.0
    return {"retrieved": int(ret), "relevant_retrieved": int(rr), "relevant_total": int(tot),
            "precision": p, "recall": r, "f1_score": f1}
def _inputs_phrase(inp):
    return f"a search that retrieved {_fmt(inp.get('retrieved'))} documents, {_fmt(inp.get('relevant_retrieved'))} of them relevant, out of {_fmt(inp.get('relevant_total'))} relevant in all" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The precision is the relevant retrieved over the retrieved, which is {_fmt(res['precision'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The precision is the relevant retrieved {_fmt(inp.get('relevant_retrieved'))} over the retrieved {_fmt(inp.get('retrieved'))}, which is {_fmt(res['precision'])}." , f"The recall is the relevant retrieved {_fmt(inp.get('relevant_retrieved'))} over the relevant total {_fmt(inp.get('relevant_total'))}, which is {_fmt(res['recall'])}." , f"The F1 score is twice the precision {_fmt(res['precision'])} times the recall {_fmt(res['recall'])} over the precision plus the recall, which is {_fmt(res['f1_score'])}." ]
def alt_line(inp, res):
    return f"Check the precision the other way: the precision times the retrieved is {_fmt(_r5(res['precision'] * res['retrieved']))}, which is the relevant retrieved." 
def alt_agrees(inp, res):
    return abs(res["relevant_retrieved"] - _r5(res["precision"] * res["retrieved"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"precision {_fmt(res['precision'])}", f"recall {_fmt(res['recall'])}", f"F1 score {_fmt(res['f1_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ret = rng.randrange(1, 100001)
        rr = rng.randrange(0, ret + 1)
        tot = rng.randrange(rr, 100001) if rr < 100000 else 100000
        p = _r5(rr / ret)
        r = _r5(rr / tot)
        f1 = _r5(2 * p * r / (p + r)) if (p + r) > 0 else 0.0
        if f1 > 0.7:
            over += 1
    return f'100 seeded samples: {over} over seven tenths F1 and {100 - over} at or under seven tenths.'

inputs = {'retrieved': 100, 'relevant_retrieved': 80, 'relevant_total': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


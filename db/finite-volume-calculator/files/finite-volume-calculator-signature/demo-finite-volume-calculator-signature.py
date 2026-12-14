"""Demo program for the Finite Volume Calculator Database (finite-volume-calculator-signature).
Run: python3 demo-finite-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# finite-volume-calculator-signature record 1: What A Finite Volume Calculator Is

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
    fi = inp.get("in_flux")
    fo = inp.get("out_flux")
    sr = inp.get("source_rate")
    h = inp.get("step")
    if not _is_num(fi):
        return {"error": "The in flux must be a number."}
    if not _is_num(fo):
        return {"error": "The out flux must be a number."}
    if not _is_num(sr):
        return {"error": "The source rate must be a number."}
    if not _is_num(h):
        return {"error": "The step must be a number."}
    if h <= 0 or h > 10:
        return {"error": "The step must be larger than zero and no larger than ten."}
    net = _r5(fo - fi)
    src = _r5(sr * h)
    res = _r5(net - src)
    return {"in_flux": fi, "out_flux": fo, "source_rate": sr, "step": h,
            "net_flux": net, "source": src, "residual": res,
            "update": _r5(res * h / 2)}

def _inputs_phrase(inp):
    return (f"An in flux of {_fmt(inp.get('in_flux'))}, an out flux of {_fmt(inp.get('out_flux'))}, "
            f"a source rate of {_fmt(inp.get('source_rate'))}, and a step of {_fmt(inp.get('step'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The net flux is {_fmt(inp.get('out_flux'))} minus {_fmt(inp.get('in_flux'))}, "
            f"which is {_fmt(res['net_flux'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The net flux is {_fmt(inp.get('out_flux'))} minus {_fmt(inp.get('in_flux'))}, which is {_fmt(res['net_flux'])}.",
            f"The source is {_fmt(inp.get('source_rate'))} times {_fmt(inp.get('step'))}, which is {_fmt(res['source'])}.",
            f"The residual is {_fmt(res['net_flux'])} minus {_fmt(res['source'])}, which is {_fmt(res['residual'])}."]

def alt_line(inp, res):
    return (f"Subtract the source from the net flux: {_fmt(res['net_flux'])} minus "
            f"{_fmt(res['source'])} is {_fmt(res['residual'])}, the residual.")

def alt_agrees(inp, res):
    return _r5(res["net_flux"] - res["source"]) == res["residual"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"net flux {_fmt(res['net_flux'])}",
            f"source {_fmt(res['source'])}",
            f"residual {_fmt(res['residual'])}",
            f"update {_fmt(res['update'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fi = rng.randrange(0, 10)
        fo = rng.randrange(0, 10)
        sr = rng.randrange(0, 6)
        h = rng.choice([0.5, 1.0, 2.0])
        net = fo - fi
        src = sr * h
        upd = (net - src) * h / 2
        if upd > 1:
            over += 1
    return f"100 seeded volumes: {over} with an update above one and {100 - over} at or under it."

inputs = {'in_flux': 3.0, 'out_flux': 7.0, 'source_rate': 2.0, 'step': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


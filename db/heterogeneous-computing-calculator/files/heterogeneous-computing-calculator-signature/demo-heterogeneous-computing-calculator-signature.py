"""Demo program for the Heterogeneous Computing Calculator Database (heterogeneous-computing-calculator-signature).
Run: python3 demo-heterogeneous-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# heterogeneous-computing-calculator-signature record 1: What A Heterogeneous Computing Calculator Is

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
    cpu = inp.get("cpu_cores")
    gpu = inp.get("gpu_cores")
    cgf = inp.get("cpu_gflops")
    ggf = inp.get("gpu_gflops")
    if not _is_whole(cpu) or cpu < 1 or cpu > 100000:
        return {"error": "The cpu cores must be a whole number from one to one hundred thousand."}
    if not _is_whole(gpu) or gpu < 0 or gpu > 100000:
        return {"error": "The gpu cores must be a whole number from zero to one hundred thousand."}
    if not _is_num(cgf) or cgf <= 0 or cgf > 10000:
        return {"error": "The cpu gigaflops must be a number greater than zero and no more than ten thousand."}
    if not _is_num(ggf) or ggf <= 0 or ggf > 10000:
        return {"error": "The gpu gigaflops must be a number greater than zero and no more than ten thousand."}
    total_cores = _r5(cpu + gpu)
    cpu_total = _r5(cpu * cgf)
    gpu_total = _r5(gpu * ggf)
    combined = _r5(cpu_total + gpu_total)
    share = _r5(gpu_total / combined * 100) if combined > 0 else 0.0
    return {"cpu_cores": int(cpu), "gpu_cores": int(gpu),
            "cpu_gflops": cgf, "gpu_gflops": ggf,
            "total_cores": total_cores, "cpu_total_gflops": cpu_total,
            "gpu_total_gflops": gpu_total, "combined_gflops": combined,
            "gpu_share_pct": share}
def _inputs_phrase(inp):
    return f"a heterogeneous computing calculator of {_fmt(inp.get('cpu_cores'))} cpu cores, {_fmt(inp.get('gpu_cores'))} gpu cores, {_fmt(inp.get('cpu_gflops'))} cpu gigaflops, and {_fmt(inp.get('gpu_gflops'))} gpu gigaflops"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cores is the cpu cores plus the gpu cores, which is {_fmt(res['total_cores'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cores is the cpu cores plus the gpu cores, which is {_fmt(res['total_cores'])}.", f"The cpu total is the cpu cores times the cpu gigaflops, which is {_fmt(res['cpu_total_gflops'])}.", f"The gpu total is the gpu cores times the gpu gigaflops, which is {_fmt(res['gpu_total_gflops'])}."]
def alt_line(inp, res):
    return f"Check the combined gigaflops the other way: the cpu total plus the gpu total is {_fmt(_r5(res['cpu_total_gflops'] + res['gpu_total_gflops']))}, which is the combined gigaflops."
def alt_agrees(inp, res):
    return abs(res["combined_gflops"] - (res["cpu_total_gflops"] + res["gpu_total_gflops"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cores {_fmt(res['total_cores'])}", f"cpu total {_fmt(res['cpu_total_gflops'])}", f"gpu total {_fmt(res['gpu_total_gflops'])}", f"combined gigaflops {_fmt(res['combined_gflops'])}", f"gpu share {_fmt(res['gpu_share_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 100001)
        g = rng.randrange(0, 100001)
        if g > c:
            over += 1
    return f'100 seeded mixed machines: {over} with more gpu cores than cpu cores and {100 - over} at or under it.'

inputs = {'cpu_cores': 16, 'gpu_cores': 8, 'cpu_gflops': 10, 'gpu_gflops': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


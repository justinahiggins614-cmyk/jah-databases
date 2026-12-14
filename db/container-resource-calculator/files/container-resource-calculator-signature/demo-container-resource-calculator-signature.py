"""Demo program for the Container Resource Calculator Database (container-resource-calculator-signature).
Run: python3 demo-container-resource-calculator-signature.py
The calculator computes from the numbers given.
"""
# container-resource-calculator-signature record 1: What A Container Resource Calculator Is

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
    containers = inp.get("containers")
    cpu_per_container = inp.get("cpu_per_container")
    memory_per_container_gb = inp.get("memory_per_container_gb")
    if not _is_whole(containers) or containers < 1 or containers > 100000:
        return {"error": "The containers must be a whole number from one to one hundred thousand."}
    if not _is_num(cpu_per_container) or cpu_per_container < 0.01 or cpu_per_container > 64:
        return {"error": "The processor per container must be a number greater than zero and no more than sixty-four."}
    if not _is_num(memory_per_container_gb) or memory_per_container_gb < 0.01 or memory_per_container_gb > 1024:
        return {"error": "The memory per container must be a number greater than zero and no more than one thousand twenty-four."}
    total_cpu = _r5(containers * cpu_per_container)
    total_memory_gb = _r5(containers * memory_per_container_gb)
    overhead_cpu = _r5(containers * 0.1)
    cpu_per_gb = _r5(cpu_per_container / memory_per_container_gb)
    return {"containers": int(containers), "cpu_per_container": cpu_per_container, "memory_per_container_gb": memory_per_container_gb, "total_cpu": total_cpu, "total_memory_gb": total_memory_gb, "overhead_cpu": overhead_cpu, "cpu_per_gb": cpu_per_gb}
def _inputs_phrase(inp):
    return f"a fleet of {_fmt(inp.get('containers'))} containers with {_fmt(inp.get('cpu_per_container'))} processor each and {_fmt(inp.get('memory_per_container_gb'))} gigabytes each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total processor is {_fmt(inp.get('containers'))} times {_fmt(inp.get('cpu_per_container'))}, which is {_fmt(res['total_cpu'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total processor is the containers times the processor per container, which is {_fmt(res['total_cpu'])}." , f"The total memory is the containers times the memory per container, which is {_fmt(res['total_memory_gb'])}." , f"The overhead processor is the containers times one tenth, which is {_fmt(res['overhead_cpu'])}." ]
def alt_line(inp, res):
    return f"Check the processor the other way: the containers times the processor per container is {_fmt(_r5(res['containers'] * res['cpu_per_container']))}, which is the total processor." 
def alt_agrees(inp, res):
    return abs(_r5(res["containers"] * res["cpu_per_container"]) - res["total_cpu"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total processor {_fmt(res['total_cpu'])}", f"total memory {_fmt(res['total_memory_gb'])}", f"overhead processor {_fmt(res['overhead_cpu'])}", f"processor per memory {_fmt(res['cpu_per_gb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "containers": rng.randrange(1, 100001),
        "cpu_per_container": rng.randrange(1, 6401) / 100.0,
        "memory_per_container_gb": rng.randrange(1, 102401) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_cpu"] > 100:
            over += 1
    return f'100 seeded container resource calculators: {over} with a total processor over one hundred cores and {100 - over} at or under it.'

inputs = {'containers': 50, 'cpu_per_container': 2, 'memory_per_container_gb': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


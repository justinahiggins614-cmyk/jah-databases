"""Demo program for the Virtual Machine Sizing Calculator Database (virtual-machine-sizing-calculator-signature).
Run: python3 demo-virtual-machine-sizing-calculator-signature.py
The calculator computes from the numbers given.
"""
# virtual-machine-sizing-calculator-signature record 1: What A Virtual Machine Sizing Calculator Is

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
    vms = inp.get("vms")
    vcpu_per_vm = inp.get("vcpu_per_vm")
    ram_per_vm_gb = inp.get("ram_per_vm_gb")
    host_cores = inp.get("host_cores")
    if not _is_whole(vms) or vms < 1 or vms > 100000:
        return {"error": "The virtual machines must be a whole number from one to one hundred thousand."}
    if not _is_whole(vcpu_per_vm) or vcpu_per_vm < 1 or vcpu_per_vm > 128:
        return {"error": "The virtual processors per machine must be a whole number from one to one hundred twenty-eight."}
    if not _is_num(ram_per_vm_gb) or ram_per_vm_gb < 0.5 or ram_per_vm_gb > 1024:
        return {"error": "The memory per machine must be a number from one half to one thousand twenty-four."}
    if not _is_whole(host_cores) or host_cores < 1 or host_cores > 1024:
        return {"error": "The host cores must be a whole number from one to one thousand twenty-four."}
    total_vcpu = vms * vcpu_per_vm
    total_ram_gb = _r5(vms * ram_per_vm_gb)
    hosts_needed = math.ceil(total_vcpu / host_cores)
    host_utilization_pct = _r5(total_vcpu / (hosts_needed * host_cores) * 100)
    return {"vms": int(vms), "vcpu_per_vm": int(vcpu_per_vm), "ram_per_vm_gb": ram_per_vm_gb, "host_cores": int(host_cores), "total_vcpu": total_vcpu, "total_ram_gb": total_ram_gb, "hosts_needed": hosts_needed, "host_utilization_pct": host_utilization_pct}
def _inputs_phrase(inp):
    return f"a fleet of {_fmt(inp.get('vms'))} machines with {_fmt(inp.get('vcpu_per_vm'))} virtual processors each and {_fmt(inp.get('ram_per_vm_gb'))} gigabytes each on hosts of {_fmt(inp.get('host_cores'))} cores" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total virtual processors are {_fmt(inp.get('vms'))} times {_fmt(inp.get('vcpu_per_vm'))}, which is {_fmt(res['total_vcpu'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total virtual processors is the machines times the virtual processors per machine, which is {_fmt(res['total_vcpu'])}." , f"The total memory is the machines times the memory per machine, which is {_fmt(res['total_ram_gb'])}." , f"The hosts needed is the total virtual processors over the host cores, rounded up, which is {_fmt(res['hosts_needed'])}." ]
def alt_line(inp, res):
    return f"Check the machines the other way: the machines times the virtual processors per machine is {_fmt(_r5(res['vms'] * res['vcpu_per_vm']))}, which is the total virtual processors." 
def alt_agrees(inp, res):
    return abs(_r5(res["vms"] * res["vcpu_per_vm"]) - res["total_vcpu"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total virtual processors {_fmt(res['total_vcpu'])}", f"total memory {_fmt(res['total_ram_gb'])}", f"hosts needed {_fmt(res['hosts_needed'])}", f"host use {_fmt(res['host_utilization_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "vms": rng.randrange(1, 100001),
        "vcpu_per_vm": rng.randrange(1, 129),
        "ram_per_vm_gb": rng.randrange(50, 102401) / 100.0,
        "host_cores": rng.randrange(1, 1025),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_vcpu"] > 100:
            over += 1
    return f'100 seeded virtual machine sizing calculators: {over} with a total over one hundred virtual processors and {100 - over} at or under it.'

inputs = {'vms': 40, 'vcpu_per_vm': 4, 'ram_per_vm_gb': 8, 'host_cores': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Neuromorphic Computing Calculator Database (neuromorphic-computing-calculator-signature).
Run: python3 demo-neuromorphic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# neuromorphic-computing-calculator-signature record 1: What A Neuromorphic Computing Calculator Is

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
    n = inp.get("neurons")
    s = inp.get("synapses_per_neuron")
    r = inp.get("spike_rate")
    e = inp.get("energy_per_spike")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The neurons must be a whole number from one to one hundred thousand."}
    if not _is_whole(s) or s < 1 or s > 10000:
        return {"error": "The synapses per neuron must be a whole number from one to ten thousand."}
    if not _is_whole(r) or r < 1 or r > 1000:
        return {"error": "The spike rate must be a whole number from one to one thousand."}
    if not _is_whole(e) or e < 100 or e > 100000:
        return {"error": "The energy per spike must be a whole number from one hundred to one hundred thousand."}
    n = int(n)
    s = int(s)
    r = int(r)
    e = int(e)
    spikes = n * r
    power = _r5(spikes * e / 1000000)
    return {"neurons": n, "synapses_per_neuron": s, "spike_rate": r, "energy_per_spike": e,
            "total_synapses": n * s,
            "spikes_per_second": spikes,
            "power_uw": power,
            "energy_per_neuron": _r5(power / n)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('neurons'))} neurons with {_fmt(inp.get('synapses_per_neuron'))} synapses each, "
            f"spike rate {_fmt(inp.get('spike_rate'))}, energy per spike {_fmt(inp.get('energy_per_spike'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total synapses are {_fmt(inp.get('neurons'))} times "
            f"{_fmt(inp.get('synapses_per_neuron'))}, which is {_fmt(res['total_synapses'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total synapses are {_fmt(inp.get('neurons'))} times {_fmt(inp.get('synapses_per_neuron'))}, which is {_fmt(res['total_synapses'])}.",
            f"The spikes per second are {_fmt(inp.get('neurons'))} times {_fmt(inp.get('spike_rate'))}, which is {_fmt(res['spikes_per_second'])}.",
            f"The power is {_fmt(res['spikes_per_second'])} times {_fmt(inp.get('energy_per_spike'))} over one million, which is {_fmt(res['power_uw'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total synapses over the neurons are "
            f"{_fmt(res['total_synapses'])} over {_fmt(inp.get('neurons'))}, which is "
            f"{_fmt(res['total_synapses'] // int(inp.get('neurons')))}, the synapses per neuron.")

def alt_agrees(inp, res):
    return res["total_synapses"] // int(inp.get("neurons")) == int(inp.get("synapses_per_neuron"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total synapses {_fmt(res['total_synapses'])}",
            f"spikes per second {_fmt(res['spikes_per_second'])}",
            f"power {_fmt(res['power_uw'])}",
            f"energy per neuron {_fmt(res['energy_per_neuron'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        r = rng.randrange(1, 501)
        e = rng.randrange(100, 50001)
        if n * r * e / 1000000 > 1000:
            over += 1
    return f"100 seeded neuromorphic chips: {over} with a power over a thousand and {100 - over} at or under it."

inputs = {'neurons': 1000, 'synapses_per_neuron': 100, 'spike_rate': 10, 'energy_per_spike': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


"""Demo program for the Error Rate Calculator Database (error-rate-calculator-signature).
Run: python3 demo-error-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# error-rate-calculator-signature record 1: What An Error Rate Calculator Is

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
    total_bits = inp.get("total_bits")
    error_bits = inp.get("error_bits")
    total_packets = inp.get("total_packets")
    failed_packets = inp.get("failed_packets")
    time_s = inp.get("time_seconds")
    if not _is_whole(total_bits) or total_bits < 1 or total_bits > 1000000000:
        return {"error": "The total bits must be a whole number from one to one billion."}
    if not _is_whole(error_bits) or error_bits < 0 or error_bits > total_bits:
        return {"error": "The error bits must be a whole number from zero to the total bits."}
    if not _is_whole(total_packets) or total_packets < 1 or total_packets > 1000000000:
        return {"error": "The total packets must be a whole number from one to one billion."}
    if not _is_whole(failed_packets) or failed_packets < 0 or failed_packets > total_packets:
        return {"error": "The failed packets must be a whole number from zero to the total packets."}
    if not _is_num(time_s) or time_s <= 0 or time_s > 1000000:
        return {"error": "The time must be a number greater than zero and no more than one million."}
    ber = _r5(error_bits / total_bits)
    per = _r5(failed_packets / total_packets)
    throughput = _r5((total_bits - error_bits) / time_s)
    accuracy = _r5((total_bits - error_bits) / total_bits * 100)
    return {"total_bits": int(total_bits), "error_bits": int(error_bits),
            "total_packets": int(total_packets), "failed_packets": int(failed_packets),
            "time_seconds": time_s, "bit_error_rate": ber, "packet_error_rate": per,
            "throughput_bps": throughput, "accuracy_pct": accuracy}
def _inputs_phrase(inp):
    return f"a transmission of {_fmt(inp.get('total_bits'))} bits with {_fmt(inp.get('error_bits'))} error bits, {_fmt(inp.get('total_packets'))} packets with {_fmt(inp.get('failed_packets'))} failed, over {_fmt(inp.get('time_seconds'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bit error rate is {_fmt(inp.get('error_bits'))} over {_fmt(inp.get('total_bits'))}, which is {_fmt(res['bit_error_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bit error rate is {_fmt(inp.get('error_bits'))} over {_fmt(inp.get('total_bits'))}, which is {_fmt(res['bit_error_rate'])}." , f"The packet error rate is {_fmt(inp.get('failed_packets'))} over {_fmt(inp.get('total_packets'))}, which is {_fmt(res['packet_error_rate'])}." , f"The accuracy is {_fmt(inp.get('total_bits'))} minus {_fmt(inp.get('error_bits'))} over {_fmt(inp.get('total_bits'))} times one hundred, which is {_fmt(res['accuracy_pct'])}." ]
def alt_line(inp, res):
    return f"Check the accuracy the other way: one hundred minus the bit error rate times one hundred is {_fmt(_r5(100 - res['bit_error_rate'] * 100))}, near the accuracy." 
def alt_agrees(inp, res):
    return abs((100 - res["bit_error_rate"] * 100) - res["accuracy_pct"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bit error rate {_fmt(res['bit_error_rate'])}", f"packet error rate {_fmt(res['packet_error_rate'])}", f"throughput {_fmt(res['throughput_bps'])}", f"accuracy {_fmt(res['accuracy_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tb = rng.randrange(1, 1000001)
        eb = rng.randrange(0, tb + 1)
        if eb / tb > 0.01:
            over += 1
    return f'100 seeded transmissions: {over} with a bit error rate over one hundredth and {100 - over} at or under it.'

inputs = {'total_bits': 1000000, 'error_bits': 100, 'total_packets': 1000, 'failed_packets': 10, 'time_seconds': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


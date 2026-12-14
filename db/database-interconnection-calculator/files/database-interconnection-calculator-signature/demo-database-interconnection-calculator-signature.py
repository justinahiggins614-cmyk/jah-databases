"""Demo program for the Database Interconnection Calculator Database (database-interconnection-calculator-signature).
Run: python3 demo-database-interconnection-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-interconnection-calculator-signature record 1: What A Database Interconnection Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    databases = inp.get("databases")
    links = inp.get("links")
    latency = inp.get("latency_ms")
    data = inp.get("data_mb")
    throughput = inp.get("throughput_mbps")
    if not _is_whole(databases) or databases < 2:
        return {"error": "The databases must be a whole number of two or more."}
    if not _is_whole(links) or links < 0:
        return {"error": "The links must be a whole number that is not negative."}
    possible = int(databases) * (int(databases) - 1) // 2
    if links > possible:
        return {"error": "The links cannot be more than the possible links."}
    if not _is_num(latency) or latency < 0:
        return {"error": "The latency must be a number that is not negative."}
    if not _is_num(data) or data < 0:
        return {"error": "The data must be a number that is not negative."}
    if not _is_num(throughput) or throughput <= 0:
        return {"error": "The throughput must be a number larger than zero."}
    density = _r5(links / possible)
    return {"databases": int(databases), "links": int(links),
            "latency_ms": latency, "data_mb": data, "throughput_mbps": throughput,
            "possible_links": possible, "density": density,
            "links_per_database": _r5(2 * links / databases),
            "transfer_seconds": _r5(data * 8 / throughput),
            "data_gb": _r5(data / 1024),
            "density_percent": _r5(density * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('databases'))} databases with {_fmt(inp.get('links'))} links")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('databases'))} databases hold {_fmt(res['possible_links'])} possible links, "
            f"and {_fmt(inp.get('links'))} links over them give a density of {_fmt(res['density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The possible links are {_fmt(inp.get('databases'))} times one less than the databases, halved, which is {_fmt(res['possible_links'])}.",
            f"The density is {_fmt(inp.get('links'))} links over {_fmt(res['possible_links'])} possible links, which is {_fmt(res['density'])}.",
            f"The transfer takes {_fmt(inp.get('data_mb'))} megabytes times eight over {_fmt(inp.get('throughput_mbps'))} megabits a second, which is {_fmt(res['transfer_seconds'])} seconds."]

def alt_line(inp, res):
    return (f"Count the possible links again from the databases: {_fmt(res['possible_links'])} possible links "
            f"give the same density of {_fmt(res['density'])}.")

def alt_agrees(inp, res):
    n = int(inp.get("databases"))
    return n * (n - 1) // 2 == res["possible_links"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible links {_fmt(res['possible_links'])}",
            f"density {_fmt(res['density'])}",
            f"links per database {_fmt(res['links_per_database'])}",
            f"transfer seconds {_fmt(res['transfer_seconds'])}",
            f"data in gigabytes {_fmt(res['data_gb'])}",
            f"density percent {_fmt(res['density_percent'])}"]

def seeded_hundred():
    rng = random.Random(714)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 21)
        possible = n * (n - 1) // 2
        links = rng.randrange(0, possible + 1)
        if links / possible > 0.5:
            over += 1
    return f"100 seeded database sets: {over} with a density over one half and {100 - over} at or under it."

inputs = {'databases': 8, 'links': 4, 'latency_ms': 10, 'data_mb': 800, 'throughput_mbps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


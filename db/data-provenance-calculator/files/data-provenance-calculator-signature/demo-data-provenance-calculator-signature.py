"""Demo program for the Data Provenance Calculator Database (data-provenance-calculator-signature).
Run: python3 demo-data-provenance-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-provenance-calculator-signature record 1: What A Data Provenance Calculator Is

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
        raise ValueError("a value is not finite")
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
    records = inp.get("records")
    transformations = inp.get("transformations")
    sources = inp.get("sources")
    bytes_per_entry = inp.get("bytes_per_entry")
    if not _is_whole(records) or records < 0 or records > 100000000:
        return {"error": 'The records must be a whole number zero or larger.'}
    if not _is_whole(transformations) or transformations < 0 or transformations > 1000:
        return {"error": 'The changes must be a whole number zero or larger.'}
    if not _is_whole(sources) or sources < 1 or sources > 10000:
        return {"error": 'The sources must be a whole number of one or more.'}
    if not _is_num(bytes_per_entry) or bytes_per_entry < 0 or bytes_per_entry > 1000000:
        return {"error": 'The bytes for each entry must be a number zero or larger.'}
    lineage_links = records * transformations
    provenance_entries = records * (transformations + 1)
    provenance_bytes = provenance_entries * bytes_per_entry
    provenance_gb = provenance_bytes / 1000000000.0
    entries_per_source = provenance_entries / sources
    return {"records": records, "transformations": transformations, "sources": sources, "bytes_per_entry": bytes_per_entry, "lineage_links": _r5(lineage_links), "provenance_entries": _r5(provenance_entries), "provenance_bytes": _r5(provenance_bytes), "provenance_gb": _r5(provenance_gb), "entries_per_source": _r5(entries_per_source)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"records {_fmt(inp.get('records'))}")
    _parts.append(f"changes {_fmt(inp.get('transformations'))}")
    _parts.append(f"sources {_fmt(inp.get('sources'))}")
    _parts.append(f"bytes for each entry {_fmt(inp.get('bytes_per_entry'))} bytes")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the provenance entries is "
            f"{_fmt(res['provenance_entries'])} entries.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The lineage links is {_fmt(res['lineage_links'])} links.",
            f"The provenance entries is {_fmt(res['provenance_entries'])} entries.",
            f"The provenance size is {_fmt(res['provenance_bytes'])} bytes.",
            f"The provenance size is {_fmt(res['provenance_gb'])} gigabytes.",
            f"The entries for each source is {_fmt(res['entries_per_source'])} entries.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["lineage_links"] + inp["records"])
    return (f"Work it a second way: the entries from the links and the records is "
            f"{_fmt(_v)} entries, the same provenance entries.")

def alt_agrees(inp, res):
    _v = _r5(res["lineage_links"] + inp["records"])
    return abs(_v - res['provenance_entries']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"lineage links {_fmt(res['lineage_links'])} links",
        f"provenance entries {_fmt(res['provenance_entries'])} entries",
        f"provenance size {_fmt(res['provenance_bytes'])} bytes",
        f"provenance size {_fmt(res['provenance_gb'])} gigabytes",
        f"entries for each source {_fmt(res['entries_per_source'])} entries",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'records': rng.choice([100, 1000, 10000, 50000]),
            'transformations': rng.choice([0, 1, 4, 8]),
            'sources': rng.choice([1, 2, 4, 10]),
            'bytes_per_entry': rng.choice([64, 128, 256, 512]),
        }
        res = calc_compute(inp)
        if res.get('provenance_entries') is not None and res['provenance_entries'] > 1000:
            over += 1
    return f"100 seeded data provenance calculators: {over} with over one thousand entries and {100 - over} at or under it."

inputs = {'records': 10000, 'transformations': 4, 'sources': 4, 'bytes_per_entry': 256}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


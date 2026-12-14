"""Demo program for the RAG Capacity Calculator Database (rag-capacity-calculator-signature).
Run: python3 demo-rag-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# rag-capacity-calculator-signature record 1: What A RAG Capacity Calculator Is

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
    documents = inp.get("documents")
    chunks_per_document = inp.get("chunks_per_document")
    chunk_tokens = inp.get("chunk_tokens")
    overlap_tokens = inp.get("overlap_tokens")
    embedding_dims = inp.get("embedding_dims")
    bytes_per_value = inp.get("bytes_per_value")
    capacity_gb = inp.get("capacity_gb")
    if not _is_whole(documents) or documents < 0 or documents > 1000000:
        return {"error": 'The document count must be a whole number zero or larger.'}
    if not _is_whole(chunks_per_document) or chunks_per_document < 1 or chunks_per_document > 1000:
        return {"error": 'The chunks in each document must be a whole number of one or more.'}
    if not _is_whole(chunk_tokens) or chunk_tokens < 1 or chunk_tokens > 10000:
        return {"error": 'The tokens in each chunk must be a whole number of one or more.'}
    if not _is_whole(overlap_tokens) or overlap_tokens < 0 or overlap_tokens > 9999:
        return {"error": 'The overlap tokens must be a whole number zero or larger.'}
    if not _is_whole(embedding_dims) or embedding_dims < 1 or embedding_dims > 4096:
        return {"error": 'The vector dimensions must be a whole number of one or more.'}
    if not _is_num(bytes_per_value) or bytes_per_value < 0.5 or bytes_per_value > 8:
        return {"error": 'The bytes for each value must be a number from one half to eight.'}
    if not _is_num(capacity_gb) or capacity_gb < 0 or capacity_gb > 100000:
        return {"error": 'The capacity must be a number zero or larger.'}
    if overlap_tokens >= chunk_tokens:
        return {"error": "The overlap must be smaller than the tokens in each chunk."}
    total_chunks = documents * chunks_per_document
    total_tokens = total_chunks * chunk_tokens
    unique_tokens = documents * (chunks_per_document * chunk_tokens - (chunks_per_document - 1) * overlap_tokens)
    bytes_per_vector = embedding_dims * bytes_per_value
    index_bytes = total_chunks * bytes_per_vector
    index_gb = index_bytes / 1000000000.0
    capacity_vectors = capacity_gb * 1000000000.0 / bytes_per_vector
    return {"documents": documents, "chunks_per_document": chunks_per_document, "chunk_tokens": chunk_tokens, "overlap_tokens": overlap_tokens, "embedding_dims": embedding_dims, "bytes_per_value": bytes_per_value, "capacity_gb": capacity_gb, "total_chunks": _r5(total_chunks), "total_tokens": _r5(total_tokens), "unique_tokens": _r5(unique_tokens), "bytes_per_vector": _r5(bytes_per_vector), "index_bytes": _r5(index_bytes), "index_gb": _r5(index_gb), "capacity_vectors": _r5(capacity_vectors)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"documents {_fmt(inp.get('documents'))}")
    _parts.append(f"chunks in each document {_fmt(inp.get('chunks_per_document'))}")
    _parts.append(f"tokens in each chunk {_fmt(inp.get('chunk_tokens'))}")
    _parts.append(f"overlap tokens {_fmt(inp.get('overlap_tokens'))}")
    _parts.append(f"vector dimensions {_fmt(inp.get('embedding_dims'))}")
    _parts.append(f"bytes for each value {_fmt(inp.get('bytes_per_value'))}")
    _parts.append(f"capacity {_fmt(inp.get('capacity_gb'))} gigabytes")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the index size is "
            f"{_fmt(res['index_gb'])} gigabytes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The chunk count is {_fmt(res['total_chunks'])}.",
            f"The token count is {_fmt(res['total_tokens'])}.",
            f"The unique tokens is {_fmt(res['unique_tokens'])}.",
            f"The vector bytes is {_fmt(res['bytes_per_vector'])} bytes.",
            f"The index bytes is {_fmt(res['index_bytes'])} bytes.",
            f"The index size is {_fmt(res['index_gb'])} gigabytes.",
            f"The capacity vectors is {_fmt(res['capacity_vectors'])}.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["unique_tokens"] + inp["documents"] * (inp["chunks_per_document"] - 1) * inp["overlap_tokens"])
    return (f"Work it a second way: the token count from the unique tokens is "
            f"{_fmt(_v)}, the same token count.")

def alt_agrees(inp, res):
    _v = _r5(res["unique_tokens"] + inp["documents"] * (inp["chunks_per_document"] - 1) * inp["overlap_tokens"])
    return abs(_v - res['total_tokens']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"chunk count {_fmt(res['total_chunks'])}",
        f"token count {_fmt(res['total_tokens'])}",
        f"unique tokens {_fmt(res['unique_tokens'])}",
        f"vector bytes {_fmt(res['bytes_per_vector'])} bytes",
        f"index bytes {_fmt(res['index_bytes'])} bytes",
        f"index size {_fmt(res['index_gb'])} gigabytes",
        f"capacity vectors {_fmt(res['capacity_vectors'])}",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'documents': rng.choice([10, 50, 100, 500]),
            'chunks_per_document': rng.choice([1, 5, 10, 20]),
            'chunk_tokens': rng.choice([100, 500, 1000, 2000]),
            'overlap_tokens': rng.choice([0, 50]),
            'embedding_dims': rng.choice([128, 384, 768, 1536]),
            'bytes_per_value': rng.choice([1, 2, 4, 8]),
            'capacity_gb': rng.choice([1, 5, 10, 100]),
        }
        res = calc_compute(inp)
        if res.get('index_gb') is not None and res['index_gb'] > 0.001:
            over += 1
    return f"100 seeded rag capacity calculators: {over} with an index over one thousandth of a gigabyte and {100 - over} at or under it."

inputs = {'documents': 100, 'chunks_per_document': 10, 'chunk_tokens': 500, 'overlap_tokens': 50, 'embedding_dims': 768, 'bytes_per_value': 4, 'capacity_gb': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))


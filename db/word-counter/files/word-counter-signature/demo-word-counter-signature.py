"""Demo program for the Word Counter Database (word-counter-signature).
Run: python3 demo-word-counter-signature.py
The calculator computes from the numbers given.
"""
# word-counter-signature record 1: What A Word Counter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _wcwr(i):
    words, characters, sentences = i["words"], i["characters"], i["sentences"]
    if words <= 0:
        return None, "Words must be greater than zero."
    if sentences <= 0:
        return None, "Sentences must be greater than zero."
    return {"average_word_length": characters / words,
            "words_per_sentence": words / sentences,
            "reading_time_minutes": words / 200.0}, None
words = 200
characters = 1000
sentences = 10
res, err = _wcwr({'words': words, 'characters': characters, 'sentences': sentences})
average_word_length = res['average_word_length']
words_per_sentence = res['words_per_sentence']
reading_time_minutes = res['reading_time_minutes']
print(f"Worked example: words {words}, characters {characters} and sentences {sentences} — average word length {fmt(average_word_length)} characters, words per sentence {fmt(words_per_sentence)}, reading time {fmt(reading_time_minutes)} minutes.")
print(f"Equation: average word length = {characters} / {words} = {fmt(average_word_length)}.")

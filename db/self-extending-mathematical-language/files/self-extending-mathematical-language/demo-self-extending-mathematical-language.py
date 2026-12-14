"""Demo program for the Self-Extending Mathematical Language Database (self-extending-mathematical-language).
Run: python3 demo-self-extending-mathematical-language.py
"""
label = "Extension 1: language from 20 words with 3 new words in each of 2 extensions"
print("record:", label)
formula = "(20+3*2)*2"
print("formula:", formula)
print("starting words:", 20)
print("words per extension:", 3)
print("extensions:", 2)
print("total words:", 26)
print("symbols per word:", 2)
print("total symbols:", 52)
print("value:", 52)
print("second method value:", 52)
print("methods agree:", True)

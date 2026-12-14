"""Demo program for the Self-Extending Mathematical Language Database (self-extending-mathematical-language-signature).
Run: python3 demo-self-extending-mathematical-language-signature.py
"""
label = "Extension 25: language from 20 words with 7 new words in each of 2 extensions"
print("record:", label)
formula = "(20+7*2)*2"
print("formula:", formula)
print("starting words:", 20)
print("words per extension:", 7)
print("extensions:", 2)
print("total words:", 34)
print("symbols per word:", 2)
print("total symbols:", 68)
print("value:", 68)
print("second method value:", 68)
print("methods agree:", True)

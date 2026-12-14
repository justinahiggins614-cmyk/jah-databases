m=1; k=2
c=m^k
print(f'One-time pad: plaintext {m:02b} XOR key {k:02b} = ciphertext {c:02b}; every ciphertext has probability 1/4, independent of the plaintext')

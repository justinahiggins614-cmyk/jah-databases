x=[1, 2, 3, 4, 5, 6]; L=3; pos=1; w='0'
win=x[pos:pos+L]
v=sum(win) if w=='0' else sum(((-1)**n)*win[n] for n in range(len(win)))
print(f"STFT at {w} frequency, window {L} at position {pos} of {x} is {v}")

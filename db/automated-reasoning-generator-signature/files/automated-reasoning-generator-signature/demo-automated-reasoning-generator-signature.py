rows=[(True,True),(True,False),(False,True),(False,False)]
bad=[r for r in rows if r[0] and (not r[0] or r[1]) and not r[1]]
print(f'valid: modus ponens with atoms p, q; bad rows = {len(bad)}')

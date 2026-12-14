system='ZFC'; count=9; plus=10
r=f'{system} has {count} axioms; with the axiom of choice it has {plus}' if plus is not None else (f'{system} has {count} postulates' if 'geometry' in system else f'{system} has {count} axioms')
print(r)

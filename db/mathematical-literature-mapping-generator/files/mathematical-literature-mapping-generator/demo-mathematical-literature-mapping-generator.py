edges=[(0, 1), (0, 2), (1, 2), (2, 3), (3, 4), (4, 5), (2, 5), (1, 4)]; v=0
inn=sum(1 for a,b in edges if b==v); outn=sum(1 for a,b in edges if a==v); deg=inn+outn
print(f"paper {v} in the citation graph has degree {deg}: {outn} citations given and {inn} citations received")

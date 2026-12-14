MAPS = {'arithmetic-chain': {'numbers': [], 'addition': ['numbers'], 'subtraction': ['addition'], 'multiplication': ['addition'], 'division': ['multiplication', 'subtraction'], 'fractions': ['division'], 'decimals': ['fractions']}, 'algebra-chain': {'arithmetic': [], 'variables': ['arithmetic'], 'expressions': ['variables'], 'equations': ['expressions'], 'linear-equations': ['equations'], 'quadratics': ['linear-equations'], 'polynomials': ['quadratics']}, 'geometry-chain': {'points': [], 'lines': ['points'], 'angles': ['lines'], 'triangles': ['angles'], 'polygons': ['triangles'], 'area': ['polygons'], 'volume': ['area']}}
def prereqs(m, c):
    return MAPS[m][c]
def depth(m, c):
    ps = MAPS[m][c]
    return 0 if not ps else 1 + max(depth(m, p) for p in ps)
def chain(m, c):
    seen = []
    def visit(x):
        for p in MAPS[m][x]:
            visit(p)
        if x not in seen:
            seen.append(x)
    visit(c)
    return seen
print("prerequisites of division = " + ", ".join(prereqs("arithmetic-chain", "division")))


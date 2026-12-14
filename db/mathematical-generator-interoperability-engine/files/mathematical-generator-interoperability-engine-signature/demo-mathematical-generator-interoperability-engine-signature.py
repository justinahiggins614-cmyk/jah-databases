G={'number':['number','decimal','integer','rational','float','real'],'expression':['expression','formula','symbolic','math-expression','infix'],'json':['json','object','record','dictionary'],'text':['text','string','plain-text','sentence'],'matrix':['matrix','array-2d','vector'],'boolean':['boolean','bool'],'sequence':['sequence','list','array'],'svg':['svg','image','plot']}
o,i='integer','decimal'
def grp(f):
    return next((g for g,m in G.items() if f in m), None)
ok=o==i or (grp(o) is not None and grp(o)==grp(i)) or (grp(o)=='number' and grp(i)=='expression')
print('the output format ' + chr(39) + o + chr(39) + ' is compatible with the input format ' + chr(39) + i + chr(39) + ': ' + ('yes' if ok else 'no'))

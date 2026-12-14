group,rep,cls='S3','std','(12)'
table={'S3':{'triv':[1,1,1],'sign':[1,-1,1],'std':[2,0,-1]},'S4':{'triv':[1,1,1,1,1],'sign':[1,-1,1,1,-1],'std':[3,1,-1,0,-1]}}
classes={'S3':['e','(12)','(123)'],'S4':['e','(12)','(12)(34)','(123)','(1234)']}
v=table[group][rep][classes[group].index(cls)]
print(f'χ_{rep}({cls}) = {v} for {group}')

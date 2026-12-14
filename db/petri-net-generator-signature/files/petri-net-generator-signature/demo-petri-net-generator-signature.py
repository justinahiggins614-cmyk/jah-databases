pre=[[1, 0, 0], [0, 1, 0]]; post=[[0, 1, 0], [0, 0, 1]]; marking=[2, 0, 0]; t=0
nm=[marking[i]-pre[t][i]+post[t][i] for i in range(len(marking))]
print(f"firing transition {t} at marking {marking} gives marking {nm}")

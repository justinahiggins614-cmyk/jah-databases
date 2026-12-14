n=4
def count(n):
    cols=[]; cnt=[0]
    def place(r):
        if r==n: cnt[0]+=1; return
        for c in range(n):
            if all(c!=pc and abs(c-pc)!=r-pr for pr,pc in enumerate(cols)):
                cols.append(c); place(r+1); cols.pop()
    place(0); return cnt[0]
print("there are " + str(count(n)) + " solutions to the " + str(n) + "-queens problem")

#!/usr/bin/env python3
"""Calculator: coverage, sample size for a proportion, replication probability."""
import math,json,sys
def coverage(stored,universe): return 100.0*stored/universe if universe else 0.0
def sample_size_proportion(p=0.5,margin=0.05,z=1.96): return math.ceil((z*z*p*(1-p))/(margin*margin))
def replication_probability(p_single,n): return 1-(1-p_single)**n
if __name__=="__main__":
    print(json.dumps({"coverage_percent_example":coverage(100,100000),"sample_size_p50_margin5":sample_size_proportion(),"replication_probability_p0.5_n3":replication_probability(0.5,3)}))

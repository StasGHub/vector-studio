from pathlib import Path
import re,sys
p=Path(sys.argv[1]);s=p.read_text()
pattern=r'function unpack\(s,final\).*?(?=var input=)'
def update(m):
    text,n=re.subn(r'\bfinal\b','isLastChunk',m[0])
    assert n==5,n
    return text
s,n=re.subn(pattern,update,s,flags=re.S)
assert n==2 and s.count('<small>34.0</small>')==1
p.write_text(s.replace('<small>34.0</small>','<small>34.1</small>'))

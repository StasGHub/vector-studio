from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
k='function iconPack27(entries,status){'
assert s.count(k)==1
s=s.replace('async '+k,Path('export.js').read_text()+'\nasync '+k).replace('<small>30.0</small>','<small>31.0</small>')
p.write_text(s)

import hashlib,json,posixpath,re,sys,tarfile
from pathlib import Path
p=Path(sys.argv[1])
s=p.read_text()
start=s.index('const engine=')+len('const engine=')
engine,end=json.JSONDecoder().raw_decode(s[start:])
assert hashlib.sha256(Path('pako.tgz').read_bytes()).hexdigest()=='0d4028dc0352a740c30cbfd772917f2744986d42bfa0b06ec7642bffe7ad3941'
with tarfile.open('pako.tgz') as tar:
    modules={}
    def bundle(name):
        if name in modules:return modules[name][0]
        source=tar.extractfile('package/lib/'+name+'.js').read().decode()
        def dependency(match):
            if not match[1].startswith("."):return match[0]
            return bundle(posixpath.normpath(posixpath.join(posixpath.dirname(name),match[1])))
        source=re.sub(r"""require\(['"]([^'"]+)['"]\)""",dependency,source)
        source=re.sub(r'^(\s*)([0-9]+):(\s+)',r"\1'\2':\3",source,flags=re.M)
        variable='pako_'+name.replace('/','_')
        modules[name]=(variable,'var '+variable+' = (function () {\nvar module = {exports: {}};\nvar exports = module.exports;\n'+source+'\nreturn module.exports;\n}());')
        return variable
    top=bundle('deflate')
source='\n'.join(body for _,body in modules.values())+'\nreturn '+top+'.Deflate;'
a=engine.index('function epsDeflater(){');b=engine.index('var module={exports:{}},exports=module.exports;',a)
c=engine.index('return module.exports.Deflate;\n}',b)+len('return module.exports.Deflate;\n}')
# Compile the static compressor only after Illustrator has successfully saved an oversized EPS.
# Each quoted source line is small enough for the legacy JSX parser.
engine=engine[:b]+'var source = [\n'+',\n'.join(json.dumps(line,ensure_ascii=True) for line in source.splitlines())+'\n].join("\\n");\nreturn (new Function(source))();\n}'+engine[c:]
s=s[:start]+json.dumps(engine,ensure_ascii=True)+s[start+end:]
assert s.count('<small>24.0</small>')==1
p.write_text(s.replace('<small>24.0</small>','<small>25.0</small>'))

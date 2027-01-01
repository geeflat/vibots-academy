#!/usr/bin/env python3
"""Compile Academy Markdown into the static content.js used by index.html.

Uses only the Python 3 standard library. Run from any directory.
"""
import argparse
import json
import posixpath
import re
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'content.js'
HEADINGS = {
    "What you'll learn": 'learn', "Why we're learning this": 'why',
    "Tools you'll use": 'tools', 'Remember from previous lessons': 'recall',
    'Steps in this lesson': 'sections', 'Get an error?': 'errors',
    'Ready to move on?': 'completion', 'Further reading': 'refs',
    'Reference checkpoint': 'reference',
}
REQUIRED = {'learn','why','tools','sections','completion'}
LINK = re.compile(r'^\[([^\]]+)\]\((.+)\)$')
IMAGE = re.compile(r'^!\[(.*)\]\(([^)]+)\)$')
NUMBERED = re.compile(r'^\d+\. (.+)$')
PAIR = re.compile(r'^\*\*(.+?)\*\* — (.+)$')
META = re.compile(r'^<!-- (code|annotations): (.+) -->$')

def trim(lines):
    lines = list(lines)
    while lines and not lines[0].strip(): lines.pop(0)
    while lines and not lines[-1].strip(): lines.pop()
    return lines

def prose(lines):
    # Preserve paragraph breaks and flat Markdown bullet lists as distinct blocks.
    # Soft-wrapped lines form one paragraph; each bullet is one source line.
    blocks, current, kind = [], [], None
    def flush():
        if current:
            blocks.append(('\n' if kind == 'list' else ' ').join(current))
            current.clear()
    for line in trim(lines):
        if not line.strip():
            flush()
            kind = None
            continue
        next_kind = 'list' if line.startswith('- ') else 'paragraph'
        if kind != next_kind:
            flush()
            kind = next_kind
        current.append(line.strip())
    flush()
    return '\n\n'.join(blocks)

def split_headings(lines, level):
    """Split exact heading level; fenced Java remains opaque."""
    intro, chunks, current, fenced = [], [], None, False
    prefix = '#' * level + ' '
    for line in lines:
        if line.startswith('```'):
            fenced = not fenced
        if not fenced and line.startswith(prefix):
            current = (line[len(prefix):].strip(), [])
            chunks.append(current)
        else:
            (current[1] if current else intro).append(line)
    if fenced: raise ValueError('unclosed code fence')
    return trim(intro), [(name, trim(body)) for name,body in chunks]

def bullets(lines):
    items = []
    for line in trim(lines):
        if not line.strip(): continue
        if not line.startswith('- '): raise ValueError(f'Expected a Markdown bullet: {line}')
        items.append(line[2:])
    return items

def links(lines):
    result = []
    for item in bullets(lines):
        m = LINK.fullmatch(item)
        if not m: raise ValueError(f'Expected a Markdown link: {item}')
        result.append(list(m.groups()))
    return result

def pairs(lines):
    result = []
    for item in bullets(lines):
        m = PAIR.fullmatch(item)
        if not m: raise ValueError(f'Expected - **Label** — explanation: {item}')
        result.append(list(m.groups()))
    return result

def image_data(line, folder):
    m = IMAGE.fullmatch(line.strip())
    if not m: raise ValueError(f'Expected Markdown image: {line}')
    caption, path = m.groups()
    absolute = posixpath.normpath(posixpath.join(folder, path))
    if not absolute.startswith('lessons/') or not absolute.lower().endswith(('.png','.jpg','.jpeg','.webp')):
        raise ValueError(f'Lesson image must be in a lesson objective folder: {path}')
    return {'image':absolute,'caption':caption}

def read_metadata(line, kind):
    m = META.fullmatch(line.strip())
    if not m or m[1] != kind: raise ValueError(f'Expected {kind} metadata: {line}')
    return json.loads(m[2])

def take_image(lines, i, folder):
    result = image_data(lines[i], folder)
    i += 1
    if i < len(lines) and lines[i].strip().startswith('<!-- annotations:'):
        result['annotations'] = read_metadata(lines[i], 'annotations')
        for a in result['annotations']:
            if not all(isinstance(a.get(k), (int,float)) for k in ('x','y','w','h')):
                raise ValueError('Screenshot annotation coordinates must be numbers')
            if min(a['x'],a['y'],a['w'],a['h']) < 0 or a['x']+a['w']>100.001 or a['y']+a['h']>100.001:
                raise ValueError('Screenshot annotation outside image')
        i += 1
    return result, i

def take_code(lines, i):
    meta = read_metadata(lines[i], 'code')
    i += 1
    if i == len(lines) or lines[i].strip() != '```java':
        raise ValueError('Code metadata must be followed by a Java fence')
    i += 1
    start = i
    while i < len(lines) and lines[i] != '```': i += 1
    if i == len(lines): raise ValueError('Unclosed Java code fence')
    code_lines = lines[start:i]
    meta['text'] = '\n'.join(code_lines)
    if not isinstance(meta.get('file'), str): raise ValueError('Code needs a file label')
    ranges=meta.get('highlights',[])
    for r in ranges:
        if not (1 <= r['from'] <= r['to'] <= len(code_lines)):
            raise ValueError(f'Code highlight is outside the example: {r}')
    if meta.get('copy') == 'highlighted':
        meta.pop('copy')
        if not ranges: raise ValueError('Highlighted copy needs highlight ranges')
        selected=[line for n,line in enumerate(code_lines,1) if any(r['from']<=n<=r['to'] for r in ranges)]
        meta['copyText'] = textwrap.dedent('\n'.join(selected)).strip('\n')
    elif 'copy' in meta and not isinstance(meta['copy'], bool):
        raise ValueError('copy must be true, false or "highlighted"')
    return meta, i+1

def section(title, lines, folder):
    body, subsections = split_headings(lines, 4)
    if not title: raise ValueError('Empty step title')
    result = {'title':title}
    i=0
    while i < len(body) and not (NUMBERED.fullmatch(body[i]) or body[i].startswith(('![','<!-- code:','```'))):
        i+=1
    if trim(body[:i]): result['text'] = prose(body[:i])
    steps=[]
    while i < len(body):
        line=body[i]
        if not line.strip(): i+=1; continue
        m=NUMBERED.fullmatch(line)
        if m:
            st={'text':m[1]};i+=1
            if i<len(body) and body[i].startswith('   !['):
                im,i=take_image(body,i,folder);st.update(im)
            steps.append(st);continue
        if line.startswith('!['):
            if 'image' in result: raise ValueError('Only one standalone image per step; use numbered steps for more')
            im,i=take_image(body,i,folder);result.update(im);continue
        if line.startswith('<!-- code:'):
            if 'code' in result: raise ValueError('Only one code example per step; use another ### step')
            result['code'],i=take_code(body,i);continue
        raise ValueError(f'Unrecognized material in step {title}: {line}')
    if steps: result['steps']=steps
    seen=set()
    for name,content in subsections:
        if name in seen: raise ValueError(f'Duplicate step subsection: {name}')
        seen.add(name)
        if name=='Code explained':
            if 'code' not in result: raise ValueError('Code explained without code')
            result['code']['parts']=pairs(content)
        elif name=='Elements explained': result['parts']=pairs(content)
        elif name=='Hints': result['hints']=[{'title':a,'text':b} for a,b in pairs(content)]
        else: raise ValueError(f'Unknown step subsection: {name}')
    return result

def error_entry(title, lines, folder):
    i=next((i for i,l in enumerate(lines) if l.startswith('![')),len(lines))
    result=[title,prose(lines[:i])]
    if i<len(lines):
        im,i=take_image(lines,i,folder)
        if 'annotations' in im or trim(lines[i:]): raise ValueError('Only one unannotated error screenshot is supported')
        result.extend([im['image'],im['caption']])
    return result

def parse_lesson(path):
    lines=path.read_text(encoding='utf-8-sig').splitlines()
    if not lines or lines[0]!='---': raise ValueError('Missing --- front matter')
    end=lines.index('---',1)
    lesson={}
    for line in lines[1:end]:
        key,sep,value=line.partition(': ')
        if not sep or key in lesson: raise ValueError(f'Invalid or duplicate metadata: {line}')
        try: lesson[key]=json.loads(value)
        except json.JSONDecodeError:
            # Plain YAML-style strings are accepted; lists/objects use JSON syntax.
            if value.startswith(('[','{','"')): raise
            lesson[key]=value
    folder=path.parent.relative_to(ROOT).as_posix()
    if folder != 'lessons/'+lesson['objective'].upper() or path.stem!=lesson['label']:
        raise ValueError('Folder and filename must match objective and lesson label')
    intro, blocks = split_headings(lines[end+1:],2)
    if len(intro)!=1 or not intro[0].startswith('# '): raise ValueError('Expected one # Lesson title after metadata')
    lesson['title']=intro[0][2:]
    for heading,body in blocks:
        key=HEADINGS.get(heading)
        if key is None or key in lesson: raise ValueError(f'Unknown or duplicate lesson heading: {heading}')
        if key in ('learn','why'): lesson[key]=prose(body)
        elif key in ('tools','completion'): lesson[key]=bullets(body)
        elif key=='recall':
            refs=links(body)
            if any(not href.startswith('#') for _,href in refs): raise ValueError('Recap links must point to a lesson ID (#id)')
            lesson[key]=[href[1:] for _,href in refs]
        elif key=='refs': lesson[key]=links(body)
        elif key=='reference':
            reference=section('Reference checkpoint',body,folder)
            if set(reference)-{'title','text','code'} or not reference.get('text') or not reference.get('code') or reference['code'].get('copy') is not False:
                raise ValueError('Reference checkpoint needs explanatory prose and one read-only code example (copy: false)')
            lesson[key]=reference
        elif key in ('sections','errors'):
            leading,parts=split_headings(body,3)
            if leading: raise ValueError(f'Expected ### headings in {heading}')
            func=section if key=='sections' else error_entry
            lesson[key]=[func(title,p,folder) for title,p in parts]
    missing=REQUIRED-lesson.keys()
    if missing or any(not lesson.get(k) for k in REQUIRED):
        raise ValueError(f'Missing or empty required lesson content: {missing}')
    return lesson

def iter_images(lesson):
    for s in lesson['sections']:
        if 'image' in s: yield s['image']
        for st in s.get('steps',[]):
            if 'image' in st: yield st['image']
    for e in lesson.get('errors',[]):
        if len(e)>2: yield e[2]

def compile_curriculum():
    data=json.loads((ROOT/'curriculum.json').read_text(encoding='utf-8'))
    lessons={}
    for path in sorted((ROOT/'lessons').glob('*/*.md')):
        try: lesson=parse_lesson(path)
        except Exception as e: raise ValueError(f'{path.relative_to(ROOT)}: {e}') from e
        if lesson['id'] in lessons: raise ValueError('Duplicate lesson ID: '+lesson['id'])
        lessons[lesson['id']]=lesson
    objectives={o['id']:o for o in data['objectives']}
    if len(objectives)!=len(data['objectives']): raise ValueError('Duplicate objective ID')
    sections=data.get('sections',[])
    members=[id for section in sections for id in section['subjects']]
    if len(members)!=len(set(members)) or set(members)!=set(objectives):
        raise ValueError('Section membership must include each active subject exactly once')
    if len({section['id'] for section in sections})!=len(sections):
        raise ValueError('Duplicate section ID')
    for section in sections:
        if set(section.get('nodes',{}))!=set(section['subjects']):
            raise ValueError('Section map nodes must match subject membership: '+section['id'])
    order=[id for o in data['objectives'] for id in o['lessons']]
    if len(order)!=len(set(order)) or set(order)!=set(lessons):
        raise ValueError('curriculum.json lesson ordering does not match lesson IDs: '+str(set(order)^set(lessons)))
    def visit(id, trail=()):
        if id in trail: raise ValueError('Circular objective prerequisite: '+str(trail+(id,)))
        if id not in objectives: raise ValueError('Unknown prerequisite: '+id)
        for required in objectives[id].get('requires',[]): visit(required,trail+(id,))
    for o in data['objectives']:
        visit(o['id'])
        if o.get('recommendedNext') and o['recommendedNext'] not in objectives: raise ValueError('Unknown recommended objective')
        for id in o['lessons']:
            if lessons[id]['objective']!=o['id']: raise ValueError('Incorrect objective for '+id)
            if 'reference' in lessons[id] and id != o['lessons'][-1]: raise ValueError('Reference checkpoint must be in the final lesson: '+id)
    def prerequisite_closure(id):
        return {ancestor for parent in objectives[id].get('requires', [])
                for ancestor in (parent, *prerequisite_closure(parent))}
    closure={id: prerequisite_closure(id) for id in objectives}
    def taught_by(lesson, source_id):
        source=lessons[source_id]
        if source['objective'] == lesson['objective']:
            ordered=objectives[lesson['objective']]['lessons']
            return ordered.index(source_id) <= ordered.index(lesson['id'])
        return source['objective'] in closure[lesson['objective']]
    pending={r['path'] for r in json.loads((ROOT/'image-inventory.json').read_text(encoding='utf-8')) if r.get('pending')}
    missing=set()
    for l in lessons.values():
        for id in l.get('recall',[]):
            if id not in lessons: raise ValueError(l['id']+' has unknown recap '+id)
            if id == l['id'] or not taught_by(l, id):
                raise ValueError(l['id']+' has recap outside its prerequisite path: '+id)
        for path in iter_images(l):
            if not (ROOT/path).is_file():
                if path not in pending: raise ValueError('Missing screenshot: '+path)
                missing.add(path)
    for key, t in data['terms'].items():
        if t['lesson'] not in lessons: raise ValueError('Unknown glossary lesson: '+t['lesson'])
        source = lessons[t['lesson']]
        marker = '[[' + key + ']]'
        if t.get('section'):
            if not any(s['title'] == t['section'] for s in source['sections']):
                raise ValueError('Unknown glossary source step for ' + key + ': ' + t['section'])
        elif not any(marker in json.dumps(s) for s in source['sections']) and marker not in source['why']:
            raise ValueError('Glossary term needs an original teaching step or a source marker: ' + key)
    for l in lessons.values():
        for marker in re.findall(r'\[\[(\w+)\]\]', json.dumps(l)):
            if marker not in data['terms']: raise ValueError(l['id']+' has unknown glossary marker '+marker)
            if not taught_by(l, data['terms'][marker]['lesson']):
                raise ValueError(l['id']+' uses glossary concept outside its prerequisite path: '+marker)
    for reminder in data.get('gitReminders',{}).values():
        if any(id not in lessons for id in reminder['links']): raise ValueError('Invalid Git reminder link')
    data['lessons']=[lessons[id] for id in order]
    return data,missing

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--check',action='store_true',help='Validate sources and check generated content.js is current, without writing')
    args=ap.parse_args()
    try:
        data,missing=compile_curriculum()
        out='/* GENERATED by tools/build.py from lessons/ and curriculum.json. Do not edit directly. */\nwindow.CURRICULUM = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n'
        if args.check:
            if not OUTPUT.exists() or OUTPUT.read_text(encoding='utf-8')!=out:
                raise ValueError('content.js is stale; run python tools/build.py')
        else: OUTPUT.write_text(out,encoding='utf-8',newline='\n')
        print(f"{'Verified' if args.check else 'Built'} {len(data['lessons'])} lessons across {len(data['objectives'])} objectives ({len(missing)} pending screenshots).")
        for path in sorted(missing): print('  Pending: '+path)
    except Exception as e:
        print('Build failed: '+str(e),file=sys.stderr);return 1
    return 0

if __name__=='__main__': sys.exit(main())

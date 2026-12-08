"""Turn OneCheckSheet's existing Markdown into independently readable references.
Only reads Markdown; no repository code or binaries are run or redistributed.
"""
import re
from collections import defaultdict
from pathlib import Path

REPO = 'https://github.com/anuprm/OneCheckSheet'

def slugify(title):
    return re.sub(r'[^\w\- ]', '', title.lower()).replace(' ', '-')

def headings(lines):
    """Read ATX (# through ######) and Setext headings, ignoring fenced code."""
    fence = None
    counts = defaultdict(int)
    out = []
    for i, line in enumerate(lines):
        match = re.match(r'^\s{0,3}(`{3,}|~{3,})', line)
        if match:
            char = match[1][0]
            if fence is None: fence = (char, len(match[1]))
            elif fence[0] == char and len(match[1]) >= fence[1] and not line.strip().strip(char): fence = None
            continue
        if fence: continue
        m = re.match(r'^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+)?\s*$', line)
        at, level, title = i, None, None
        if m:
            level, title = len(m[1]), m[2]
        elif i > 0 and re.match(r'^ {0,3}(?:=+|-{3,})\s*$', line):
            previous = lines[i-1].strip()
            if previous and not re.match(r'^(?:#|[-*+>] |\d+\. |```|~~~|\|)', previous):
                at, level, title = i-1, 1 if line.lstrip().startswith('=') else 2, previous
        if title:
            slug = slugify(title)
            anchor = slug + (f'-{counts[slug]}' if counts[slug] else '')
            counts[slug] += 1
            out.append((at, level, title, anchor))
    return out


def heading_body_start(lines, at):
    return at+1 if re.match(r'^ {0,3}#{1,6}\s', lines[at]) else at+2


def topic(title, group):
    s = title.lower()
    if any(x in s for x in ['kerber', 'bloodhound', 'certipy', 'certif', 'rubeus', 'ntlm', 'ldap', 'impacket', 'netexec', 'crackmapexec', 'powerview', 'powermad', 'shadow credential', 'adcs', 'adpeas', 'adidns', 'passthecert', 'pkinit', 'rpcclient', 'smbpasswd', 'dms a', 'badsuccessor']): return 'ad'
    if any(x in s for x in ['windows', 'linux', 'powershell', 'rbash', 'sudo', 'potato', 'printspoofer', 'dirty pipe', 'dirty cow', 'looney', 'gameoverlay', 'chwoot', 'firejail', 'exim', 'shocker']): return 'systems'
    if group in {'Web Application Analysis', 'Database Analysis'}: return 'web'
    if any(x in s for x in ['sql', 'xss', 'php', 'log4', 'spring4', 'next.js', 'react2', 'gitlab']): return 'web'
    if group == 'Information Gathering' or any(x in s for x in ['port scan', 'port forward', 'ssh', 'smb', 'ftp', 'rdp', 'nfs', 'showmount', 'ping']): return 'network'
    if group in {'Password Attacks', 'Exploitation Tools', 'Post Exploitation', 'Social Engineering Tools', 'CVE', 'Payloads', 'Templates', 'Wordlists'}: return 'offensive'
    return 'fundamentals'

def build_onechecksheet(root):
    folder = root/'assets'/'onechecksheet'
    readme = folder/'README.md'
    if not readme.exists(): raise FileNotFoundError('OneCheckSheet snapshot is missing. Supply a checkout using scripts/build_index.py --onechecksheet /path/to/OneCheckSheet.')
    lines = readme.read_text(encoding='utf-8').splitlines()
    hs = headings(lines)
    items = []
    used_ids = defaultdict(int)
    def add(title, group, content, anchor, cat=None):
        if not content.strip(): return
        base = 'ocs-' + slugify(group+'-'+title)
        used_ids[base] += 1
        id_ = base + (f'-{used_ids[base]}' if used_ids[base] > 1 else '')
        words = len(content.split())
        blocks = len(re.findall(r'^```', content, re.M)) // 2
        subsections = re.findall(r'^#{2,6} (.+)$', content, re.M)
        summary = f'{group}: ' + (', '.join(subsections[:3]) + (', and more.' if len(subsections)>3 else '.') if subsections else f'{title} commands, examples, and supporting links.')
        if len(summary) > 155: summary = summary[:152].rsplit(' ',1)[0]+'…'
        if group == 'Resource directory': summary = 'A curated directory of security tools, exploit references, wordlists, and reporting resources.'
        if group == 'Contributing': summary = 'How to report issues, suggest improvements, and contribute useful references.'
        items.append(dict(id=id_, title=title, category=cat or topic(title,group), source='onechecksheet', format='markdown', file='assets/onechecksheet/README.md', sourceUrl=REPO+'/blob/main/README.md#'+anchor, group=group, minutes=max(1,round(words/220)), codeBlocks=blocks, description=summary, content=content.strip()+'\n'))
    def substantive(content):
        return bool(content.strip().strip('-* _\n'))

    def generic_region(start, end, default_group='OneCheckSheet'):
        """Adapt to the document's actual hierarchy; keep deeper headings with their tool."""
        region_headings = [h for h in hs if start <= h[0] < end]
        if not region_headings:
            content = '\n'.join(lines[start:end])
            if substantive(content): add(default_group, default_group, '# '+default_group+'\n\n'+content, '')
            return
        root = {'level': 0, 'children': [], 'start': start, 'end': end, 'title': default_group}
        stack = [root]
        for at, level, title, anchor in region_headings:
            while len(stack)>1 and stack[-1]['level'] >= level:
                stack.pop()['end'] = at
            node = dict(level=level, title=title, anchor=anchor, start=at, end=end, children=[])
            stack[-1]['children'].append(node)
            stack.append(node)
        def emit(node, group, cutoff):
            children = node['children']
            body_start = heading_body_start(lines, node['start'])
            if not children or node['level'] >= cutoff:
                body = '\n'.join(lines[body_start:node['end']])
                if substantive(body): add(node['title'], group, '# '+node['title']+'\n\n'+body, node['anchor'])
                return
            intro = '\n'.join(lines[body_start:children[0]['start']])
            if substantive(intro): add(node['title']+' overview', group, '# '+node['title']+'\n\n'+intro, node['anchor'])
            for child in children:
                emit(child, node['title'], cutoff)
        prefix = '\n'.join(lines[start:region_headings[0][0]])
        if substantive(prefix): add(default_group+' introduction', default_group, '# '+default_group+'\n\n'+prefix, '')
        for node in root['children']:
            emit(node, default_group, min(6, node['level']+2))

    command = next((h for h in hs if h[1] == 2 and h[2] == 'Commands'), None)
    if not command:
        # Renaming/removing "Commands" no longer breaks the import.
        generic_region(0, len(lines))
    else:
        command_start = command[0]
        # Preserve existing tool IDs while discovering new top-level sections at any position.
        # DonPAPI's H2 is part of the upstream Password Attacks chapter, not a new document.
        first_h1 = next((h[0] for h in hs if h[1] == 1), None)
        regions = []
        for at, level, title, anchor in hs:
            if level > 2 or at == first_h1 or title in {'Commands', 'Table of Contents', 'DonPAPI'}:
                continue
            if any(a <= at < b for a,b in regions): continue
            end = next((h[0] for h in hs if h[0]>at and h[1]<=level), len(lines))
            regions.append((at,end))
        def external(at): return any(a <= at < b for a,b in regions)
        first_directory = next((h for h in hs if h[0] < command_start and h[1] == 3 and h[2] == 'Basics' and not external(h[0])), None)
        if first_directory:
            stop = min([command_start]+[a for a,b in regions if first_directory[0]<a<command_start])
            add('Tool & resource directory','Resource directory','# Tool & resource directory\n\n'+'\n'.join(lines[first_directory[0]:stop]),first_directory[3],'fundamentals')
        payload_start = max((i for i,l,t,a in hs if l==3 and t=='Payloads' and not external(i)), default=-1)
        embedded = {'PoC', 'Modified PoC from TryHackMe', 'Execution'}
        groups = [h for h in hs if h[0]>command_start and h[1]==3 and h[2] not in embedded and not external(h[0]) and (h[2]!='Payloads' or h[0]==payload_start)]
        for pos,(start,level,group,group_anchor) in enumerate(groups):
            next_group = groups[pos+1][0] if pos+1<len(groups) else len(lines)
            end = min([next_group]+[a for a,b in regions if start<a<next_group])
            sections = [h for h in hs if start<h[0]<end and h[1]==4 and h[2] not in {'First Terminal','Second Terminal'}]
            intro_end = sections[0][0] if sections else end
            intro = '\n'.join(lines[heading_body_start(lines,start):intro_end]).strip()
            if substantive(intro): add(group+' overview',group,'# '+group+'\n\n'+intro,group_anchor)
            for k,(at,_,title,anchor) in enumerate(sections):
                stop = sections[k+1][0] if k+1<len(sections) else end
                body = '\n'.join(lines[heading_body_start(lines,at):stop])
                add(title,group,'# '+title+'\n\n'+body,anchor)
        for start,end in regions: generic_region(start,end)
        # Discover added headings before the existing resource directory as well.
        pre_limit = first_directory[0] if first_directory else command_start
        pre_regions = []
        for at, level, title, anchor in hs:
            if at>=pre_limit or level<3 or external(at) or any(a<=at<b for a,b in pre_regions): continue
            end = min([pre_limit]+[h[0] for h in hs if at<h[0]<pre_limit and h[1]<=level])
            pre_regions.append((at,end))
        for start,end in pre_regions: generic_region(start,end)
        # Content directly under Commands is imported even without category/tool headings.
        first_group = groups[0][0] if groups else len(lines)
        first_new = min([first_group]+[a for a,b in regions if a>command_start])
        intro = '\n'.join(lines[heading_body_start(lines,command_start):first_new])
        if substantive(intro): add('Commands overview','Commands','# Commands\n\n'+intro,command[3])
    extra = folder/'Extra.md'
    if extra.exists():
        add('Contributing to OneCheckSheet','Contributing',re.sub(r'^# Extra.md', '# Contributing to OneCheckSheet', extra.read_text(encoding='utf-8')),'','fundamentals')
        items[-1]['file']='assets/onechecksheet/Extra.md'
        items[-1]['sourceUrl']=REPO+'/blob/main/Extra.md'
    return items

"""Turn OneCheckSheet's existing Markdown into independently readable references.
Only reads Markdown; no repository code or binaries are run or redistributed.
"""
import re
from collections import defaultdict
from pathlib import Path

REPO = 'https://github.com/anuprm/OneCheckSheet'
GROUPS = {'Basics', 'Information Gathering', 'Web Application Analysis', 'Database Analysis',
          'Password Attacks', 'Exploitation Tools', 'Post Exploitation',
          'Social Engineering Tools', 'CVE', 'Payloads', 'Templates', 'Wordlists'}

def slugify(title):
    return re.sub(r'[^\w\- ]', '', title.lower()).replace(' ', '-')

def headings(lines):
    fence = None
    counts = defaultdict(int)
    out = []
    for i, line in enumerate(lines):
        match = re.match(r'^\s{0,3}(`{3,}|~{3,})', line)
        if match:
            char = match[1][0]
            if fence is None: fence = (char, len(match[1]))
            elif fence[0] == char and len(match[1]) >= fence[1]: fence = None
            continue
        if fence: continue
        m = re.match(r'^(#{1,6})\s+(.+?)\s*#*\s*$', line)
        if m:
            title = m[2]
            slug = slugify(title)
            anchor = slug + (f'-{counts[slug]}' if counts[slug] else '')
            counts[slug] += 1
            out.append((i, len(m[1]), title, anchor))
    return out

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
    if not readme.exists(): raise FileNotFoundError('OneCheckSheet snapshot is missing. See START-HERE.md.')
    lines = readme.read_text(encoding='utf-8').splitlines()
    hs = headings(lines)
    command_start = next(i for i,l,t,a in hs if l == 2 and t == 'Commands')
    # A few payload examples use H3 too; only the final Payloads heading starts that chapter.
    payload_start = max(i for i,l,t,a in hs if l == 3 and t == 'Payloads')
    groups = [(i,l,t,a) for i,l,t,a in hs if i > command_start and l == 3 and t in GROUPS and (t != 'Payloads' or i == payload_start)]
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
    # Preserve the complete link directory ahead of the Commands section.
    first_directory = next(i for i,l,t,a in hs if l == 3 and t == 'Basics')
    add('Tool & resource directory', 'Resource directory', '# Tool & resource directory\n\n'+'\n'.join(lines[first_directory:command_start]), 'basics', 'fundamentals')
    for pos,(start,level,group,group_anchor) in enumerate(groups):
        end = groups[pos+1][0] if pos+1 < len(groups) else len(lines)
        sections = [(i,l,t,a) for i,l,t,a in hs if start < i < end and l == 4 and t not in {'First Terminal','Second Terminal'}]
        intro_end = sections[0][0] if sections else end
        intro = '\n'.join(lines[start+1:intro_end]).strip()
        if intro and intro.strip('- \n'):
            add(group+' overview',group,'# '+group+'\n\n'+intro,group_anchor)
        for k,(at,_,title,anchor) in enumerate(sections):
            stop = sections[k+1][0] if k+1 < len(sections) else end
            content = '\n'.join(lines[at:stop])
            # Give the tool a proper document title, keeping the rest unchanged.
            content = re.sub(r'^#### ', '# ', content, count=1)
            add(title,group,content,anchor)
    extra = folder/'Extra.md'
    if extra.exists():
        add('Contributing to OneCheckSheet','Contributing',re.sub(r'^# Extra.md', '# Contributing to OneCheckSheet', extra.read_text(encoding='utf-8')),'','fundamentals')
        items[-1]['file']='assets/onechecksheet/Extra.md'
        items[-1]['sourceUrl']=REPO+'/blob/main/Extra.md'
    return items

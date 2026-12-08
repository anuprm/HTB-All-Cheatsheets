"""Regenerate the static catalog whenever PDFs are added. Requires pypdf."""
import json, re, argparse, shutil, hashlib
from urllib.parse import quote
from onechecksheet_index import build_onechecksheet
from pathlib import Path
from pypdf import PdfReader
ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--onechecksheet', type=Path, help='Path to a fresh OneCheckSheet checkout (Markdown only)')
args = parser.parse_args()
if args.onechecksheet:
    destination = ROOT/'assets'/'onechecksheet'
    destination.mkdir(parents=True, exist_ok=True)
    for name in ['README.md', 'Extra.md']:
        shutil.copyfile(args.onechecksheet/name, destination/name)
    import subprocess
    revision = subprocess.check_output(['git', '-C', str(args.onechecksheet), 'rev-parse', 'HEAD'], text=True).strip()
    (destination/'REVISION').write_text(revision+'\n')
ACRONYMS = {'http':'HTTP','httpstls':'HTTPS/TLS','xss':'XSS','csrf':'CSRF','sql':'SQL','nosql':'NoSQL','graphql':'GraphQL','ldap':'LDAP','powerview':'PowerView','bloodhound':'BloodHound','dacl':'DACL','ii':'II','i':'I','c2':'C2','siem':'SIEM','ntlm':'NTLM','mssql':'MSSQL','sccm':'SCCM','osint':'OSINT','ffuf':'ffuf','nmap':'Nmap','sqlmap':'SQLMap','windbg':'WinDbg','javascript':'JavaScript','macos':'macOS','opsec':'OPSEC','wps':'WPS','wpa3':'WPA3','wpawpa2':'WPA/WPA2','wep':'WEP','x86':'x86','crackmapexec':'CrackMapExec','wi':'Wi','fi':'Fi'}
def category(s):
    s=s.lower()
    if any(k in s for k in ['android']): return 'mobile'
    if any(k in s for k in ['active_directory','dacl','kerberos','ntlm','mssql','crackmapexec']): return 'ad'
    if any(k in s for k in ['detection','detecting','detectability','forensic','analysis','monitoring','purple','tradecraft']): return 'defense'
    if any(k in s for k in ['wi_fi','network','footprinting','pivoting','wired_equivalent','osint','common_services']): return 'network'
    if any(k in s for k in ['windows','linux','macos']): return 'systems'
    if any(k in s for k in ['web','http','sql','injection','authentication','deserialization','file_inclusion','file_upload','graphql','wordpress','server_side','xss','secure_coding','whitebox','supply_chain','common_applications']): return 'web'
    if any(k in s for k in ['password','hashcat','shells','metasploit','c2','file_transfers','brute']): return 'offensive'
    return 'fundamentals'
DESCRIPTIONS = {
'Network_Enumeration_With_Nmap': 'Discover hosts, enumerate services, and make every scan count.',
'Sql_Injection_Fundamentals': 'From your first payload to database enumeration and exploitation.',
'Active_Directory_Enumeration_Attacks': 'Map the domain. Find misconfigurations. Understand attack paths.',
'Linux_Privilege_Escalation': 'Find the weak links and turn a foothold into root access.',
'Using_The_Metasploit_Framework': 'Essential modules, payloads, and workflows in one place.',
'Web_Requests': 'Understand HTTP methods, headers, and the requests behind the web.',
'Getting_Started': 'Your first steps into labs, enumeration, and hands-on pentesting.',
'Windows_Privilege_Escalation': 'A practical reference for moving from user to administrator.',
'Cross_Site_Scripting_Xss': 'Recognize injection points and understand XSS exploitation.'
}
DEFAULTS = {'web':'Key techniques, practical commands, and quick references for web security.', 'ad':'Essential commands and attack techniques for Active Directory environments.', 'network':'A practical quick reference for reconnaissance and network assessment.', 'systems':'Core commands and techniques for navigating and assessing operating systems.', 'offensive':'Keep essential tools, commands, and hands-on workflows close at hand.', 'defense':'Investigate activity, recognize attack patterns, and sharpen your defenses.', 'mobile':'A focused reference for Android security testing and application assessment.', 'fundamentals':'Build your foundation with essential concepts and practical references.'}
items=[]
for f in sorted(p for p in ROOT.rglob('*') if p.is_file() and p.suffix.lower() == '.pdf'):
    if any(part in {'.git', '_site', '_upstream-onechecksheet', 'node_modules'} for part in f.parts): continue
    relative = f.relative_to(ROOT)
    is_book = any(part.lower() in {'book', 'books'} for part in relative.parts[:-1])
    identity = f.stem if len(relative.parts) == 1 else 'htb-' + hashlib.sha256(relative.as_posix().encode()).hexdigest()[:16]
    stem=re.sub(r'_Module_Cheat_Sheet$', '', f.stem)
    title=' '.join(ACRONYMS.get(w.lower(), w) for w in stem.split('_')).replace('Wi Fi','Wi-Fi')
    cat=category(stem)
    try: pages=len(PdfReader(f).pages)
    except Exception: pages=None
    items.append(dict(source="htb", format="pdf", collection="book" if is_book else "cheatsheet", sourceUrl="https://github.com/anuprm/HTB-All-Cheatsheets/blob/main/"+quote(relative.as_posix()), id=identity, file=relative.as_posix(), title=title, category=cat, pages=pages, size=f.stat().st_size, description=("A longer read from your book collection. Pick up exactly where you left off." if is_book else DESCRIPTIONS.get(stem,DEFAULTS[cat]))))
pdf_count = len(items)
items.extend(build_onechecksheet(ROOT))
(ROOT/'assets'/'catalog.json').write_text(json.dumps(items,indent=2)+'\n')
print(f'Indexed {pdf_count} PDFs + {len(items)-pdf_count} OneCheckSheet references = {len(items)} total')

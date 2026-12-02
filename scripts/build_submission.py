"""Package committed submission files. Requires Python 3 and Git, no extra libraries."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--ref', default='final', help='Git reference to package; defaults to the graded final tag.')
args = parser.parse_args()


def git(*arguments):
    return subprocess.check_output(['git', *arguments], cwd=ROOT)


commit = git('rev-parse', '--verify', f'{args.ref}^{{commit}}').decode().strip()
roots = {'lib', 'routes', 'views', 'public', 'tests', 'scripts'}
documents = {
    '.env.example', '.gitattributes', '.gitignore', 'README.md', 'SUBMISSION.md',
    'server.js', 'package.json', 'package-lock.json', 'render.yaml',
    'output/pdf/MyMenu_Project_Report.pdf',
    'docs/ACCEPTANCE.md', 'docs/AI_COLLABORATION_LOG.md',
    'docs/REVIEW_2026-12-02.md', 'docs/DEPLOYMENT.md',
    'docs/SUBMISSION_CHECKS.md',
    'docs/references/CourseProject2026_Moodle_2026-12-02.pdf',
    'MyMenu Project Final Proposal.pdf', 'MyMenu_Pitch_Deck_Complete_Final.pdf',
}
tracked = git('ls-tree', '-r', '--name-only', '-z', commit).decode().split('\0')
selected = sorted(name for name in tracked if name and (name in documents or name.split('/')[0] in roots))
missing = documents.difference(selected)
if missing:
    raise SystemExit(f'Missing committed submission files: {sorted(missing)}')

files = {}
for name in selected:
    parts = Path(name).parts
    if any(part in {'node_modules', '.git', '.npm-cache', '__pycache__', 'data', 'uploads'} or part.startswith('.runtime-') for part in parts):
        raise SystemExit(f'Unexpected runtime file in Git: {name}')
    if Path(name).name.startswith('.env') and name != '.env.example':
        raise SystemExit(f'Unexpected environment configuration: {name}')
    files[name] = git('show', f'{commit}:{name}')

manifest = {
    'project': 'MyMenu', 'author': 'Philippe Satel', 'release': args.ref,
    'commit': commit, 'repository': 'https://github.com/Philippe-Satel/MyMenu',
    'gradedVersion': 'https://github.com/Philippe-Satel/MyMenu/tree/final',
    'sha256': {name: hashlib.sha256(content).hexdigest() for name, content in files.items()},
}
files['SUBMISSION_VERSION.json'] = (json.dumps(manifest, indent=2) + '\n').encode()
timestamp = int(git('show', '-s', '--format=%ct', commit).decode().strip())
zip_date = datetime.fromtimestamp(timestamp, timezone.utc).timetuple()[:6]
output = ROOT / 'output/submission/MyMenu_SOEN287_Philippe_Satel_Final.zip'
output.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(output, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for name, content in sorted(files.items()):
        entry = zipfile.ZipInfo(f'MyMenu/{name}', date_time=zip_date)
        entry.compress_type = zipfile.ZIP_DEFLATED
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, content)
digest = hashlib.sha256(output.read_bytes()).hexdigest()
output.with_suffix('.sha256').write_text(f'{digest}  {output.name}\n')
print(f'{output}\nSource commit: {commit}\nFiles: {len(files)}\nSHA-256: {digest}')

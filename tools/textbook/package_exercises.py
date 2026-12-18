"""コミット済みのワークスペースと教材から演習ガイドの配布用ZIPを作る。"""
import argparse
import io
import json
from pathlib import Path
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parents[2]
WORKSPACE = 'react-basic.code-workspace'


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True).stdout


def package(ref, output):
    workspace = json.loads(git('show', f'{ref}:{WORKSPACE}'))
    folders = [entry['path'] for entry in workspace['folders'] if entry['path'] != 'ex01']
    readme = git('show', f'{ref}:docs/textbook/exercise-readme.md')
    archive = git('archive', '--format=zip', ref, '--', WORKSPACE, *folders)
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(io.BytesIO(archive)) as tracked, ZipFile(output, 'x', compression=ZIP_DEFLATED) as package_zip:
        for entry in tracked.infolist():
            package_zip.writestr(entry, tracked.read(entry))
        package_zip.mkdir('ex01/')
        package_zip.writestr('README.md', readme)
    print(output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ref', default='HEAD', help='配布するコミットまたはタグ')
    parser.add_argument('--output', type=Path, default=ROOT / 'output/exercise/chapter-01-06-projects.zip')
    args = parser.parse_args()
    package(args.ref, args.output)

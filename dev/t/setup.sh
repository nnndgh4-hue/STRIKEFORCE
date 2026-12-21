#!/bin/bash
# Sets up the STRIKEZONE Hunger Games build, test and screenshot kit in /tmp/hg (run from the repo root: bash dev/t/setup.sh)
set -e
R=$(cd "$(dirname "$0")/../.." && pwd)
mkdir -p /tmp/hg /tmp/three
cp -r "$R"/dev/{base.html,mk.py,rb.sh,hga.js,hgi.js,src,t,tools} /tmp/hg/
cp "$R"/hgreal.js "$R"/hganthem.mp3 /tmp/hg/
chmod +x /tmp/hg/rb.sh
# the real three.js r128 (the game loads it from a CDN, the tests load this copy)
[ -f /tmp/three/node_modules/three/build/three.min.js ] || (cd /tmp/three && npm init -y >/dev/null && npm install three@0.128.0 >/dev/null)
python3 -c "import playwright" 2>/dev/null || pip install --break-system-packages playwright
python3 -m playwright install chromium >/dev/null 2>&1 || python3 -m playwright install --with-deps chromium
pip list 2>/dev/null | grep -qi pillow || pip install --break-system-packages pillow
cd /tmp/hg && ./rb.sh
echo "READY: /tmp/hg/hg_test.html is the test build. See dev/HANDOFF.md, section 'Seeing the game'."

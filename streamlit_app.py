"""Arcade: every game in this repo, served as one Streamlit app.

The repo layout is left as it is (index.html is the menu, each game in its own
folder). At startup the app gathers the menu and every game folder into a
private copy (hard links, so it is instant) and serves that copy as a Streamlit
component, so each game's models, audio and art load with their proper types.
New game folders appear automatically. The .git folder is never served.
"""
import os
import re
import shutil
import tempfile
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

ROOT = Path(__file__).parent
SKIP = {".git", ".github", ".streamlit", ".devcontainer", "__pycache__"}

st.set_page_config(page_title="Arcade", page_icon="🕹️", layout="wide",
                   initial_sidebar_state="collapsed")

# Let the games fill the whole screen.
st.markdown(
    """
    <style>
      header[data-testid="stHeader"], footer {display:none !important;}
      .block-container, [data-testid="stMainBlockContainer"] {padding:0 !important; max-width:100% !important;}
      [data-testid="stAppViewContainer"], .stApp {background:#000;}
      [data-testid="stVerticalBlock"] {gap:0 !important;}
      iframe {border:none; width:100% !important; height:100vh !important; height:100dvh !important; display:block;}
    </style>
    """,
    unsafe_allow_html=True,
)

# Tells Streamlit the page is ready (otherwise it shows a "trouble loading" note).
SHIM = """<script>(function(){if(window.parent===window)return;function post(m){m.isStreamlitMessage=true;
try{window.parent.postMessage(m,"*")}catch(e){}}post({type:"streamlit:componentReady",apiVersion:1});
post({type:"streamlit:setFrameHeight",height:900});})();</script>"""


def _link(src, dst):
    try:
        os.link(src, dst)
    except OSError:
        shutil.copy2(src, dst)


def _stamp() -> str:
    """Changes whenever any game file changes, so a fresh copy is built after every push
    (hard-linked copies would otherwise keep serving the old files)."""
    newest, count = 0.0, 0
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP and not d.startswith(".")]
        for f in filenames:
            try:
                newest = max(newest, os.stat(os.path.join(dirpath, f)).st_mtime); count += 1
            except OSError:
                pass
    return f"{newest:.0f}-{count}"


@st.cache_resource(max_entries=1)
def build_site(stamp: str) -> str:
    out = Path(tempfile.mkdtemp(prefix="arcade-"))
    games = []
    for item in sorted(ROOT.iterdir()):
        if item.name in SKIP or item.name.startswith("."):
            continue
        if item.is_dir() and (item / "index.html").exists():
            shutil.copytree(item, out / item.name, copy_function=shutil.copy2)
            games.append(item.name)
    menu = (ROOT / "index.html").read_text(encoding="utf-8")
    # The component server serves files, not folders: point each card at the game's index.html.
    for g in games:
        menu = re.sub(r'href="(\./)?%s/?"' % re.escape(g), 'href="%s/index.html"' % g, menu)
    menu = menu.replace("</head>", SHIM + "</head>", 1)
    (out / "index.html").write_text(menu, encoding="utf-8")
    return str(out)


arcade = components.declare_component("arcade", path=build_site(_stamp()))
arcade(key="arcade", default=None)

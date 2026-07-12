#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
为 Codex 中文文档站生成导航树与搜索索引。
  - nav-tree.json   : 左侧栏「站点导航」分组（label/href/key），标题取自各页 <title>
  - search-index.json: 关键词搜索语料（url/title/group/headings/text 摘要）

用法: python3 build_index.py   （在站点根目录执行）
"""
import pathlib
import re
import json
import html as _html

ROOT = pathlib.Path('.')


def strip_tags(s: str) -> str:
    s = re.sub(r'<script[\s\S]*?</script>', ' ', s, flags=re.I)
    s = re.sub(r'<style[\s\S]*?</style>', ' ', s, flags=re.I)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = _html.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def title_of(t: str) -> str:
    m = re.search(r'<title[^>]*>(.*?)</title>', t, re.I | re.S)
    return m.group(1).strip() if m else ''


def headings_of(t: str):
    out = []
    for h in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', t, re.I | re.S):
        txt = strip_tags(h)
        if txt:
            out.append(txt)
    return out


def group_of(name: str) -> str:
    if name.startswith('start'):
        return '快速上手'
    if name.startswith('office'):
        return '办公实战'
    if name in ('docs-cli', 'docs-skills', 'docs-models', 'docs-pricing'):
        return '开发者'
    if name.startswith('docs'):
        return '文档中心'
    return '其他'


pages = []
for f in sorted(ROOT.glob('*.html')):
    t = f.read_text(encoding='utf-8')
    name = f.stem
    title = title_of(t)
    m = re.search(r'<div class="post-body"[^>]*>([\s\S]*?)</div>\s*<footer', t, re.I)
    body = m.group(1) if m else ''
    if not body:
        m2 = re.search(r'<div class="content"[^>]*>([\s\S]*?)</div>\s*<footer', t, re.I)
        body = m2.group(1) if m2 else t
    text = strip_tags(body)[:300]
    pages.append({
        'url': '/' + f.name,
        'key': name,
        'title': title or name,
        'group': group_of(name),
        'headings': headings_of(t),
        'text': text,
    })

# nav-tree.json：按分组聚合
groups_order = ['快速上手', '办公实战', '文档中心', '开发者', '其他']
by_group = {}
for p in pages:
    by_group.setdefault(p['group'], []).append({'label': p['title'], 'href': p['url'], 'key': p['key']})
tree = [{'group': g, 'items': by_group[g]} for g in groups_order if g in by_group]

# search-index.json
index = [{'url': p['url'], 'title': p['title'], 'group': p['group'], 'headings': p['headings'], 'text': p['text']} for p in pages]

ROOT.joinpath('nav-tree.json').write_text(json.dumps(tree, ensure_ascii=False, indent=2), encoding='utf-8')
ROOT.joinpath('search-index.json').write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding='utf-8')

print('pages:', len(pages))
print('groups:', [g['group'] + f"({len(g['items'])})" for g in tree])

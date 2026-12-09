#!/usr/bin/env python3
"""Convert decoded .fig node tree (nodes.json + blobs.pkl) into compact render trees.

Usage: python3 tools/gen.py <work_dir> <out_dir> <frame-name-prefix> [...]
Output: <out_dir>/<slug>.json  (render tree)  and a list of used image hashes.
"""
import json, pickle, struct, sys, re, os, collections

WORK = sys.argv[1]
OUT = sys.argv[2]
WANT = sys.argv[3:]

N = json.load(open(os.path.join(WORK, 'nodes.json')))
BLOBS = pickle.load(open(os.path.join(WORK, 'blobs.pkl'), 'rb'))


def gk(g):
    return (g['sessionID'], g['localID'])


by = {gk(n['guid']): n for n in N}
kids = collections.defaultdict(list)
for n in N:
    p = n.get('parentIndex')
    if p:
        kids[gk(p['guid'])].append(n)
for k in kids:
    kids[k].sort(key=lambda x: x['parentIndex']['position'])

USED_IMAGES = set()


def hexhash(h):
    return bytes(h).hex() if isinstance(h, list) else h


def rgba(c, op=1.0):
    a = c.get('a', 1) * op
    r, g, b = [round(c[k] * 255) for k in 'rgb']
    if a >= 0.999:
        return '#%02x%02x%02x' % (r, g, b)
    return 'rgba(%d,%d,%d,%s)' % (r, g, b, round(a, 3))


def path_from_blob(idx):
    b = bytes(BLOBS[idx]['bytes'])
    i = 0
    out = []
    n = len(b)
    while i < n:
        c = b[i]
        i += 1
        if c == 0:
            out.append('Z')
        elif c == 1:
            x, y = struct.unpack_from('<ff', b, i); i += 8
            out.append('M%s %s' % (fmt(x), fmt(y)))
        elif c == 2:
            x, y = struct.unpack_from('<ff', b, i); i += 8
            out.append('L%s %s' % (fmt(x), fmt(y)))
        elif c == 4:
            v = struct.unpack_from('<6f', b, i); i += 24
            out.append('C' + ' '.join(fmt(t) for t in v))
        elif c == 3:
            v = struct.unpack_from('<4f', b, i); i += 16
            out.append('Q' + ' '.join(fmt(t) for t in v))
        else:
            break
    return ''.join(out)


def fmt(x):
    s = ('%.3f' % x).rstrip('0').rstrip('.')
    return s if s not in ('-0', '') else '0'


def paints_css(paints, size):
    """Return (background css list, solid color or None, has_image)."""
    layers = []
    solid = None
    for p in reversed(paints or []):
        if not p.get('visible', True):
            continue
        t = p.get('type')
        op = p.get('opacity', 1.0)
        if t == 'SOLID':
            col = rgba(p['color'], op)
            layers.append(('color', col))
            solid = col
        elif t and t.startswith('GRADIENT'):
            stops = p.get('stops', [])
            tr = p.get('transform', {})
            # approximate angle from transform
            import math
            if t == 'GRADIENT_LINEAR':
                m00, m01 = tr.get('m00', 1), tr.get('m01', 0)
                m10, m11 = tr.get('m10', 0), tr.get('m11', 1)
                # direction vector in node space = inverse transform of (1,0)
                det = m00 * m11 - m01 * m10 or 1
                dx, dy = m11 / det, -m10 / det
                ang = math.degrees(math.atan2(dx, -dy)) if (dx or dy) else 180
                ang = (math.degrees(math.atan2(dy, dx)) + 90)
                st = ','.join('%s %s%%' % (rgba(s['color'], op), fmt(s['position'] * 100)) for s in stops)
                layers.append(('grad', 'linear-gradient(%sdeg,%s)' % (fmt(ang), st)))
            else:
                st = ','.join('%s %s%%' % (rgba(s['color'], op), fmt(s['position'] * 100)) for s in stops)
                layers.append(('grad', 'radial-gradient(circle,%s)' % st))
        elif t == 'IMAGE':
            h = p.get('image', {}).get('hash')
            if not h:
                continue
            hh = hexhash(h)
            USED_IMAGES.add(hh)
            tr = p.get('transform') or {}
            m00, m11 = tr.get('m00', 1), tr.get('m11', 1)
            ok = abs(tr.get('m01', 0)) < 1e-3 and abs(tr.get('m10', 0)) < 1e-3 and m00 > 0 and m11 > 0
            mode = p.get('imageScaleMode', 'FILL')
            if mode in ('FILL', 'STRETCH', None) and ok and (abs(m00 - 1) > 1e-3 or abs(m11 - 1) > 1e-3 or abs(tr.get('m02', 0)) > 1e-3 or abs(tr.get('m12', 0)) > 1e-3):
                w, h2 = size
                bw, bh = w / m00, h2 / m11
                px, py = -tr.get('m02', 0) / m00 * w, -tr.get('m12', 0) / m11 * h2
                layers.append(('img', {'u': hh, 'size': '%spx %spx' % (fmt(bw), fmt(bh)), 'pos': '%spx %spx' % (fmt(px), fmt(py))}))
            elif mode == 'FIT':
                layers.append(('img', {'u': hh, 'size': 'contain', 'pos': 'center'}))
            else:
                layers.append(('img', {'u': hh, 'size': 'cover', 'pos': 'center'}))
    return layers, solid


def effects_css(effects):
    sh = []
    blur = None
    bblur = None
    for e in effects or []:
        if not e.get('visible', True):
            continue
        t = e['type']
        if t in ('DROP_SHADOW', 'INNER_SHADOW'):
            o = e.get('offset', {})
            sh.append('%s%spx %spx %spx %spx %s' % ('inset ' if t == 'INNER_SHADOW' else '', fmt(o.get('x', 0)), fmt(o.get('y', 0)), fmt(e.get('radius', 0)), fmt(e.get('spread', 0)), rgba(e['color'])))
        elif t == 'FOREGROUND_BLUR':
            blur = e.get('radius', 0)
        elif t == 'BACKGROUND_BLUR':
            bblur = e.get('radius', 0)
    return sh, blur, bblur


WEIGHT = {'Thin': 100, 'ExtraLight': 200, 'Light': 300, 'Regular': 400, 'Medium': 500, 'SemiBold': 600, 'Semi Bold': 600, 'Bold': 700, 'ExtraBold': 800, 'Black': 900}


def font_css(n):
    f = n.get('fontName', {})
    style = f.get('style', 'Regular')
    italic = 'Italic' in style
    base = style.replace('Italic', '').strip() or 'Regular'
    css = {
        'fontFamily': f.get('family', 'Poppins'),
        'fontWeight': WEIGHT.get(base, 400),
        'fontSize': n.get('fontSize', 16),
    }
    if italic:
        css['fontStyle'] = 'italic'
    lh = n.get('lineHeight')
    if lh:
        u = lh.get('units')
        if u == 'RAW':
            css['lineHeight'] = fmt(lh['value'])
        elif u == 'PIXELS':
            css['lineHeight'] = fmt(lh['value']) + 'px'
        elif u == 'PERCENT':
            css['lineHeight'] = fmt(lh['value'] / 100)
    ls = n.get('letterSpacing')
    if ls and ls.get('value'):
        css['letterSpacing'] = (fmt(ls['value'] / 100) + 'em') if ls['units'] == 'PERCENT' else (fmt(ls['value']) + 'px')
    tc = n.get('textCase')
    if tc == 'UPPER':
        css['textTransform'] = 'uppercase'
    elif tc == 'LOWER':
        css['textTransform'] = 'lowercase'
    elif tc == 'TITLE':
        css['textTransform'] = 'capitalize'
    td = n.get('textDecoration')
    if td == 'UNDERLINE':
        css['textDecoration'] = 'underline'
    elif td == 'STRIKETHROUGH':
        css['textDecoration'] = 'line-through'
    return css


def style_fill_color(ov):
    """Resolve color for a text style override."""
    if ov.get('fillPaints'):
        for p in ov['fillPaints']:
            if p.get('type') == 'SOLID':
                return rgba(p['color'], p.get('opacity', 1))
    ref = ov.get('styleIdForFill')
    if ref and 'guid' in ref:
        st = by.get(gk(ref['guid']))
        if st:
            for p in st.get('fillPaints', []) or []:
                if p.get('type') == 'SOLID':
                    return rgba(p['color'], p.get('opacity', 1))
    return None


def text_runs(n, chars):
    td = n.get('textData', {})
    ids = td.get('characterStyleIDs')
    table = {o['styleID']: o for o in td.get('styleOverrideTable', [])}
    if not ids or not table:
        return None
    runs = []
    cur = None
    start = 0
    for i, sid in enumerate(ids + [None]):
        if sid != cur:
            if i > 0:
                seg = chars[start:i]
                ov = table.get(cur, {}) if cur else {}
                st = {}
                if ov:
                    c = style_fill_color(ov)
                    if c:
                        st['color'] = c
                    if ov.get('fontName') or ov.get('fontSize'):
                        tmp = dict(n)
                        tmp.update({k: v for k, v in ov.items() if k in ('fontName', 'fontSize', 'lineHeight', 'letterSpacing', 'textCase', 'textDecoration')})
                        f = font_css(tmp)
                        st.update({k: v for k, v in f.items() if k in ('fontFamily', 'fontWeight', 'fontSize', 'fontStyle', 'textDecoration', 'textTransform')})
                    ref = ov.get('styleIdForText')
                    if ref and 'guid' in ref and not ov.get('fontName'):
                        sn = by.get(gk(ref['guid']))
                        if sn and sn.get('fontName'):
                            tmp = dict(n); tmp.update(sn)
                            f = font_css(tmp)
                            st.update({k: v for k, v in f.items() if k in ('fontFamily', 'fontWeight', 'fontSize', 'fontStyle')})
                runs.append({'t': seg, 's': st})
            cur = sid
            start = i
    return runs


def matrix_css(t):
    m00, m01, m02, m10, m11, m12 = [t.get(k, d) for k, d in (('m00', 1), ('m01', 0), ('m02', 0), ('m10', 0), ('m11', 1), ('m12', 0))]
    if abs(m01) < 1e-6 and abs(m10) < 1e-6 and abs(m00 - 1) < 1e-6 and abs(m11 - 1) < 1e-6:
        return None, m02, m12
    # rotation/flip: left/top = 0, use matrix with translation
    return 'matrix(%s,%s,%s,%s,%s,%s)' % tuple(fmt(v) for v in (m00, m10, m01, m11, m02, m12)), 0, 0


def apply_override(n, ov):
    m = dict(n)
    if ov:
        for k, v in ov.items():
            if k != 'guidPath':
                m[k] = v
    ov = ov or {}

    def style_of(key):
        ref = m.get(key)
        if ref and 'guid' in ref:
            return by.get(gk(ref['guid']))
        return None

    # Shared styles are authoritative: stored paints on a node can be stale.
    for key, target in (('styleIdForFill', 'fillPaints'), ('styleIdForStrokeFill', 'strokePaints')):
        st = style_of(key)
        if st and st.get('fillPaints') is not None:
            # explicit override of the paints without changing the style ref wins
            if target in ov and key not in ov:
                continue
            m[target] = st['fillPaints']
    st = style_of('styleIdForEffect')
    if st and st.get('effects') is not None and not ('effects' in ov and 'styleIdForEffect' not in ov):
        m['effects'] = st['effects']
    st = style_of('styleIdForText')
    if st:
        for k in ('fontName', 'fontSize', 'lineHeight', 'letterSpacing', 'textCase', 'textDecoration'):
            if k in st and not (k in ov and 'styleIdForText' not in ov):
                m[k] = st[k]
    return m


def build(n, path, overrides, derived, depth=0):
    """Build render node. path = tuple of guids from outermost instance; overrides/derived keyed by path tuples."""
    g = gk(n['guid'])
    cur = path + (g,)
    ov = overrides.get(cur)
    n = apply_override(n, ov)
    if not n.get('visible', True):
        return None
    t = n['type']
    d = derived.get(cur, {})
    size = n.get('size', {'x': 0, 'y': 0})
    if d.get('size'):
        size = d['size']
    tr = n.get('transform', {})
    if d.get('transform'):
        tr = d['transform']
    w, h = size['x'], size['y']
    node = {'k': 'd', 'w': round(w, 3), 'h': round(h, 3)}
    st = {}
    mx, left, top = matrix_css(tr)
    node['x'] = round(left, 3)
    node['y'] = round(top, 3)
    if mx:
        st['transform'] = mx
        st['transformOrigin'] = '0 0'
    if n.get('opacity', 1) < 0.999:
        st['opacity'] = round(n['opacity'], 3)
    node['n'] = n.get('name', '')

    sh, blur, bblur = effects_css(n.get('effects'))
    if sh and t not in ('TEXT', 'VECTOR', 'BOOLEAN_OPERATION'):
        st['boxShadow'] = ','.join(sh)
    filt = []
    if blur:
        filt.append('blur(%spx)' % fmt(blur / 2))
    if t in ('VECTOR', 'BOOLEAN_OPERATION') and sh:
        filt.append('drop-shadow(%s)' % sh[0].replace('inset ', ''))
    if filt:
        st['filter'] = ' '.join(filt)
    if bblur:
        st['backdropFilter'] = 'blur(%spx)' % fmt(bblur / 2)

    # corner radius
    if t in ('FRAME', 'SYMBOL', 'INSTANCE', 'ROUNDED_RECTANGLE', 'RECTANGLE', 'ELLIPSE'):
        if t == 'ELLIPSE':
            st['borderRadius'] = '50%'
        else:
            tl = n.get('rectangleTopLeftCornerRadius'); tr_ = n.get('rectangleTopRightCornerRadius')
            br = n.get('rectangleBottomRightCornerRadius'); bl = n.get('rectangleBottomLeftCornerRadius')
            if n.get('rectangleCornerRadiiIndependent') and None not in (tl, tr_, br, bl):
                st['borderRadius'] = ' '.join('%spx' % fmt(v) for v in (tl, tr_, br, bl))
            elif n.get('cornerRadius'):
                st['borderRadius'] = '%spx' % fmt(n['cornerRadius'])

    if t == 'TEXT':
        node['k'] = 't'
        chars = n.get('textData', {}).get('characters', n.get('characters', ''))
        css = font_css(n)
        layers, solid = paints_css(n.get('fillPaints'), (w, h))
        if solid:
            css['color'] = solid
        ah = n.get('textAlignHorizontal', 'LEFT')
        css['textAlign'] = {'LEFT': 'left', 'CENTER': 'center', 'RIGHT': 'right', 'JUSTIFIED': 'justify'}.get(ah, 'left')
        if n.get('textAutoResize') == 'WIDTH_AND_HEIGHT':
            css['whiteSpace'] = 'pre'
            node['w'] = None
            node['h'] = None
        else:
            css['whiteSpace'] = 'pre-wrap'
            css['wordBreak'] = 'break-word'
            node['w'] = round(w, 3)
            node['h'] = None if n.get('textAutoResize') == 'HEIGHT' else round(h, 3)
            va = n.get('textAlignVertical', 'TOP')
            if va in ('CENTER', 'BOTTOM') and node['h']:
                css['display'] = 'flex'
                css['flexDirection'] = 'column'
                css['justifyContent'] = 'center' if va == 'CENTER' else 'flex-end'
        if sh:
            css['textShadow'] = sh[0].replace('inset ', '')
        node['c'] = chars
        runs = text_runs(n, chars)
        if runs and len(runs) > 1:
            node['r'] = runs
        st.update(css)
        node['s'] = st
        return node

    if t in ('VECTOR', 'BOOLEAN_OPERATION', 'LINE'):
        node['k'] = 'v'
        paths = []
        fills, fsolid = paints_css(n.get('fillPaints'), (w, h))
        strokes, ssolid = paints_css(n.get('strokePaints'), (w, h))
        fg = n.get('fillGeometry') or []
        for geo in fg:
            if 'commandsBlob' in geo:
                paths.append({'d': path_from_blob(geo['commandsBlob']), 'f': fsolid or 'none', 'r': 'evenodd' if geo.get('windingRule') == 'ODD' else 'nonzero'})
        sg = n.get('strokeGeometry') or []
        if sg and ssolid:
            for geo in sg:
                if 'commandsBlob' in geo:
                    paths.append({'d': path_from_blob(geo['commandsBlob']), 'f': ssolid, 'r': 'nonzero'})
        elif t == 'LINE' and ssolid:
            paths.append({'d': 'M0 0L%s 0' % fmt(w), 'f': 'none', 'stroke': ssolid, 'sw': n.get('strokeWeight', 1)})
        if fills and fills[-1][0] == 'img':
            node['k'] = 'd'  # image-filled vector -> treat as box
        node['p'] = paths
        node['s'] = st
        if node['k'] == 'v':
            return node if paths else None

    # box-like
    layers, solid = paints_css(n.get('fillPaints'), (w, h))
    bg_img, bg_size, bg_pos, bg_color = [], [], [], None
    for kind, val in layers:
        if kind == 'img':
            bg_img.append('url(__IMG__%s)' % val['u']); bg_size.append(val['size']); bg_pos.append(val['pos'])
        elif kind == 'grad':
            bg_img.append(val); bg_size.append('auto'); bg_pos.append('0 0')
        else:
            bg_color = val if not bg_img else bg_color
            if bg_img and kind == 'color':
                bg_color = val
    # layers were built bottom->top reversed list; css wants top first
    if bg_img:
        # layers already top-first (reversed(paints)); CSS wants top-first too
        st['backgroundImage'] = ','.join(bg_img)
        st['backgroundSize'] = ','.join(bg_size)
        st['backgroundPosition'] = ','.join(bg_pos)
        st['backgroundRepeat'] = 'no-repeat'
    if bg_color:
        st['backgroundColor'] = bg_color
    # strokes
    sw = n.get('strokeWeight', 0) or 0
    _, ssolid = paints_css(n.get('strokePaints'), (w, h))
    if sw and ssolid and t not in ('LINE',):
        align = n.get('strokeAlign', 'INSIDE')
        if align == 'INSIDE':
            ins = 'inset 0 0 0 %spx %s' % (fmt(sw), ssolid)
            st['boxShadow'] = (st['boxShadow'] + ',' if 'boxShadow' in st else '') + ins
        elif align == 'OUTSIDE':
            out = '0 0 0 %spx %s' % (fmt(sw), ssolid)
            st['boxShadow'] = (st['boxShadow'] + ',' if 'boxShadow' in st else '') + out
        else:
            half = sw / 2
            st['boxShadow'] = (st['boxShadow'] + ',' if 'boxShadow' in st else '') + 'inset 0 0 0 %spx %s,0 0 0 %spx %s' % (fmt(half), ssolid, fmt(half), ssolid)
    if t in ('FRAME', 'SYMBOL', 'INSTANCE') and not n.get('frameMaskDisabled', True):
        st['overflow'] = 'hidden'
    node['s'] = st

    # children
    if node['k'] == 'v':
        return node
    ch = []
    if t == 'INSTANCE':
        sd = n.get('symbolData', {})
        sym = by.get(gk(sd['symbolID'])) if sd.get('symbolID') else None
        if sym:
            ov2 = dict(overrides)
            for o in sd.get('symbolOverrides', []):
                gp = tuple(gk(x) for x in o['guidPath']['guids'])
                oo = {k: v for k, v in o.items() if k != 'guidPath'}
                ov2[cur + gp] = {**ov2.get(cur + gp, {}), **oo}
            dr2 = dict(derived)
            for o in n.get('derivedSymbolData', []) or []:
                gp = tuple(gk(x) for x in o['guidPath']['guids'])
                dr2[cur + gp] = o
            for c in kids[gk(sym['guid'])]:
                r = build(c, cur, ov2, dr2, depth + 1)
                if r:
                    ch.append(r)
    elif t not in ('BOOLEAN_OPERATION',):
        for c in kids[g]:
            r = build(c, path, overrides, derived, depth + 1)
            if r:
                ch.append(r)
    if ch:
        node['ch'] = ch
    return node


def slug(s):
    return re.sub(r'[^a-z0-9]+', '_', s.lower()).strip('_') or 'frame_14_unnamed'


def find_frames(prefixes):
    out = []
    for n in N:
        if n['type'] == 'FRAME' and any(n.get('name', '').startswith(p) for p in prefixes):
            par = by.get(gk(n['parentIndex']['guid']))
            if par and par['type'] == 'CANVAS' and 'Website' in par.get('name', ''):
                out.append(n)
    return out


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    frames = find_frames(WANT)
    for f in sorted(frames, key=lambda x: x['name']):
        tree = build(f, (), {}, {})
        tree['x'] = 0; tree['y'] = 0
        name = slug(f['name'])
        json.dump(tree, open(os.path.join(OUT, name + '.json'), 'w'), separators=(',', ':'))
        print(name, f['size'], os.path.getsize(os.path.join(OUT, name + '.json')))
    json.dump(sorted(USED_IMAGES), open(os.path.join(OUT, '_images.json'), 'w'))
    print('images used', len(USED_IMAGES))

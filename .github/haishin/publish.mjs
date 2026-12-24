// 開発用リポジトリの完成ファイルを、この配信用リポジトリに入れる道具。
// 使い方：node .github/haishin/publish.mjs [ゲーム名…] [--force] [--no-push] [--src=ゲーム名=開発用のフォルダ]
// 1) 開発用の VERSION が前に入れたとき（state.json）とちがうゲームだけ、完成ファイルを取り出して縮める
// 2) そのゲームだけが入ったコミットを dist/<ゲーム名> に作る（jsDelivr は1つの版をまるごと読むので、小さくするため）
// 3) main の <ゲーム名>/ に同じファイルと、2) のコミットの番号を書いたファイル（VERSION など）を入れる
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(import.meta.dirname, '../..'), HERE = path.join(ROOT, '.github/haishin');
const esbuild = createRequire(path.join(process.env.ESBUILD_DIR || HERE, 'x.js'))('esbuild');
const args = process.argv.slice(2), has = f => args.includes(f);
const only = args.filter(a => !a.startsWith('--'));
const local = Object.fromEntries(args.filter(a => a.startsWith('--src=')).map(a => { const [, n, ...p] = a.split('='); return [n, path.resolve(p.join('='))]; }));
const TOKEN = process.env.DEV_READ_TOKEN || '';
const WHO = { GIT_AUTHOR_NAME: 'shakai-kyozai', GIT_AUTHOR_EMAIL: 'shakai-kyozai@users.noreply.github.com', GIT_COMMITTER_NAME: 'shakai-kyozai', GIT_COMMITTER_EMAIL: 'shakai-kyozai@users.noreply.github.com' };
const run = (cwd, cmd, a, o = {}) => execFileSync(cmd, a, { cwd, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env, ...WHO, GIT_TERMINAL_PROMPT: '0' }, ...o }).trim();
const git = (...a) => run(ROOT, 'git', a);
const tryGit = (...a) => { try { return git(...a); } catch { return ''; } };

const glob = p => p.endsWith('/') ? f => f.startsWith(p) : (r => f => r.test(f))(new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$'));

// ---- 縮める（コメントと空白を取り、長い変数名を短くする。グローバルの名前は変えない）
const js = (s, format) => esbuild.transformSync(s, { loader: 'js', minify: true, charset: 'utf8', logLevel: 'error', ...(format ? { format } : {}) }).code;
const css = s => esbuild.transformSync(s, { loader: 'css', minify: true, charset: 'utf8', logLevel: 'error' }).code;
function html(s) {
  return s.replace(/<!--[\s\S]*?-->|<script\b([^>]*)>([\s\S]*?)<\/script>|<style\b([^>]*)>([\s\S]*?)<\/style>/g, (m, sa, sc, ta, tc) => {
    if (m.startsWith('<!--')) return '';
    if (tc !== undefined) return `<style${ta}>${css(tc)}</style>`;
    if (!sc.trim() || /\bsrc=|\btype=/.test(sa)) return m;
    return `<script${sa}>${js(sc)}</script>`;
  });
}
// 1914 の page.js は、画面の形・見た目・プログラムが文字の形で入っているので、中も縮める
function twPage(s) {
  const w = {}; new Function('window', s)(w); const P = w.TW_PAGE;
  return 'window.TW_PAGE=' + JSON.stringify({ ...P, css: P.css.map(css), html: P.html.replace(/<!--[\s\S]*?-->/g, ''), mods: P.mods.map(m => js(m, 'esm')) }) + ';\n';
}
function shrink(f, buf) {
  if (!/\.(js|css|html)$/.test(f)) return buf;
  const s = buf.toString('utf8');
  let t = f.endsWith('.css') ? css(s) : f.endsWith('.html') ? html(s) : /^\s*window\.TW_PAGE=/.test(s) ? twPage(s) : js(s);
  return Buffer.byteLength(t) < buf.length * .99 ? Buffer.from(t) : buf; // ほとんど縮まないもの（絵のデータなど）は、そのまま入れる
}

function fetchSrc(g, tmp) {
  if (local[g.name]) return local[g.name];
  const d = path.join(tmp, g.name), auth = TOKEN ? ['-c', 'http.https://github.com/.extraheader=AUTHORIZATION: basic ' + Buffer.from('x-access-token:' + TOKEN).toString('base64')] : [];
  // まず中身なしで取り、VERSION だけを見る。新しいときだけ全部を取る
  run(tmp, 'git', [...auth, 'clone', '-q', '--depth', '1', '--filter=blob:none', '--no-checkout', `https://github.com/${g.repo}`, d]);
  run(d, 'git', [...auth, 'checkout', '-q', 'HEAD', '--', 'VERSION']);
  return { d, rest: () => run(d, 'git', [...auth, 'checkout', '-q', 'HEAD', '--', '.']) };
}

function publish(g, tmp) {
  const statePath = path.join(HERE, 'state.json'), state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  let src = fetchSrc(g, tmp), rest = null; if (typeof src !== 'string') { rest = src.rest; src = src.d; }
  const ver = fs.readFileSync(path.join(src, 'VERSION'), 'utf8').trim();
  if (state[g.name] === ver && !has('--force')) { console.log(`${g.name}：変わっていません（${ver.slice(0, 7)}）`); return false; }
  if (rest) rest();
  const inc = g.include.map(p => [p, glob(p)]), exc = (g.exclude || []).map(glob);
  const all = run(src, 'git', ['-c', 'core.quotepath=off', 'ls-files']).split('\n');
  for (const [p, t] of inc) if (!all.some(t)) throw new Error(`${g.name}：${p} が開発用リポジトリにありません`);
  for (const p of g.optional || []) inc.push([p, glob(p)]); // まだなくても止まらない
  const files = all.filter(f => inc.some(([, t]) => t(f)) && !exc.some(t => t(f)));
  const out = path.join(ROOT, g.name), rev = g.rev || 'VERSION';
  fs.rmSync(out, { recursive: true, force: true });
  let size = 0;
  for (const f of files) {
    let b = fs.readFileSync(path.join(src, f));
    for (const [a, z] of (g.replace || {})[f] || []) { const s = b.toString('utf8'); if (!s.includes(a)) throw new Error(`${g.name}：${f} に「${a}」がありません`); b = Buffer.from(s.replaceAll(a, z)); }
    b = shrink(f, b); size += b.length;
    if (b.length > 20e6) throw new Error(`${g.name}：${f} が 20MB をこえています（jsDelivr で配れません）`);
    fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.writeFileSync(path.join(out, f), b);
  }
  git('add', '-A', '-f', '--', g.name);
  // そのゲームだけのコミット
  const sub = git('write-tree', `--prefix=${g.name}/`), tree = run(ROOT, 'git', ['mktree'], { input: `040000 tree ${sub}\t${g.name}\n` });
  const br = `dist/${g.name}`, parent = tryGit('rev-parse', '-q', '--verify', `refs/remotes/origin/${br}`);
  const same = parent && git('rev-parse', `${parent}^{tree}`) === tree;
  const c = same ? parent : git('commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `${g.name}：${ver.slice(0, 7)}`);
  fs.writeFileSync(path.join(out, rev), c + '\n');
  state[g.name] = ver; fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n');
  git('add', '-A', '-f', '--', g.name, '.github/haishin/state.json');
  git('commit', '-q', '-m', `${g.name}：開発用の ${ver.slice(0, 7)} を入れる（配信用の番号 ${c.slice(0, 7)}）`);
  if (!has('--no-push')) git('push', '-q', '--atomic', 'origin', `${c}:refs/heads/${br}`, 'HEAD:refs/heads/main');
  console.log(`${g.name}：${ver.slice(0, 7)} を入れました（${files.length}個、${(size / 1e6).toFixed(1)}MB、配信用の番号 ${c.slice(0, 7)}）`);
  return true;
}

const conf = JSON.parse(fs.readFileSync(path.join(HERE, 'games.json'), 'utf8')).games;
const bad = only.filter(n => !conf.some(g => g.name === n)); if (bad.length) throw new Error('games.json にないゲーム：' + bad);
let done = 0, fail = 0;
for (const g of conf.filter(g => !only.length || only.includes(g.name))) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'haishin-')), before = git('rev-parse', 'HEAD');
  try { if (publish(g, tmp)) done++; } catch (e) {
    fail++; git('reset', '-q', '--hard', before); git('clean', '-fdq', '--', g.name);
    // 鍵が記録に出ないように、命令の中身は書かない
    console.log(`::error::${g.name}：入れられませんでした。${String(e.stderr || (e.spawnargs || e.cmd ? 'git の命令が失敗しました' : e.message)).replace(/basic \S+/g, 'basic ***').slice(0, 500)}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `done=${done}\n`);
if (fail) process.exitCode = 1;

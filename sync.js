/* Přihlášení e-mailovým odkazem a ukládání postupu do Supabase.
   Hra funguje i offline: postup se drží v prohlížeči a po přihlášení se sloučí se serverem. */
(() => {
  const cfg = window.STOLETI_CONFIG || {};
  const ok = window.supabase && cfg.url && cfg.key;
  const sb = ok ? window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: "pkce" } }) : null;
  let user = null, timer = null, guest = false;
  try { guest = localStorage.getItem("stoleti_guest") === "1"; } catch (e) {}

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toRow = S => ({ user_id: user.id, xp: S.xp, streak: S.streak, last_played: S.last || null, done: S.done, badges: S.badges });
  const fromRow = r => ({ xp: r.xp, streak: r.streak, last: r.last_played || "", done: r.done || {}, badges: r.badges || [] });

  // Sloučení dvou stavů: nic se neztratí, bere se lepší výsledek.
  function merge(a, b) {
    const done = { ...a.done };
    for (const [k, v] of Object.entries(b.done || {})) if (!done[k] || done[k].score < v.score) done[k] = v;
    const newer = (a.last || "") >= (b.last || "") ? a : b;
    return { xp: Math.max(a.xp, b.xp), streak: newer.streak, last: newer.last, done, badges: [...new Set([...(a.badges || []), ...(b.badges || [])])] };
  }

  async function init(local) {
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    user = data.session?.user || null;
    if (!user) return null;
    const { data: row, error } = await sb.from("progress").select("*").eq("user_id", user.id).maybeSingle();
    if (error) { console.warn(error); return null; }
    const merged = row ? merge(local, fromRow(row)) : local;
    await sb.from("progress").upsert(toRow(merged));
    return merged;
  }

  function push(S) {
    if (!sb || !user) return;
    clearTimeout(timer);
    timer = setTimeout(() => sb.from("progress").upsert(toRow(S)).then(({ error }) => error && console.warn(error)), 800);
  }

  const needsLogin = () => !!sb && !user && !guest;

  function chip() {
    if (!sb) return "";
    return user ? `<button class="acct" onclick="Sync.logout()" title="Odhlásit ${esc(user.email)}">☁ Odhlásit</button>`
                : `<button class="acct" onclick="Sync.showLogin()">Přihlásit</button>`;
  }

  let appEl = null, done = null;
  function loginScreen(el, cb) {
    appEl = el; done = cb;
    el.innerHTML = `<div class="login">
      <span class="logo">Století v kapse</span>
      <h2>Nastup do tramvaje</h2>
      <p>Zadej e-mail a pošleme ti odkaz pro přihlášení. Tvůj postup se pak uloží a uvidíš ho na telefonu i na počítači.</p>
      <form id="lf"><input id="em" type="email" autocomplete="email" required placeholder="tvuj@email.cz"></form>
      <button class="btn red wide" id="ls">Poslat odkaz</button>
      <div id="lm"></div>
      <button class="lnk" id="lg">Hrát bez přihlášení</button>
    </div>`;
    const send = async e => {
      e && e.preventDefault();
      const email = el.querySelector("#em").value.trim(), m = el.querySelector("#lm"), b = el.querySelector("#ls");
      if (!email) return;
      b.disabled = true; b.textContent = "Posílám…";
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
      b.disabled = false; b.textContent = "Poslat znovu";
      m.innerHTML = error ? `<div class="msg err">Odkaz se nepodařilo poslat: ${esc(error.message)}</div>`
                          : `<div class="msg">Hotovo. Otevři e-mail na ${esc(email)} a klikni na odkaz. Může trvat minutu, mrkni i do spamu.</div>`;
    };
    el.querySelector("#lf").onsubmit = send;
    el.querySelector("#ls").onclick = send;
    el.querySelector("#lg").onclick = () => { guest = true; try { localStorage.setItem("stoleti_guest", "1"); } catch (e) {} cb(); };
  }

  async function logout() { if (sb) await sb.auth.signOut(); user = null; guest = false; try { localStorage.removeItem("stoleti_guest"); } catch (e) {} location.reload(); }
  function showLogin() { guest = false; try { localStorage.removeItem("stoleti_guest"); } catch (e) {} loginScreen(document.getElementById("app"), () => window.goHome && window.goHome()); }

  if (sb) sb.auth.onAuthStateChange((ev, session) => { if (ev === "SIGNED_IN" && /[?&]code=/.test(location.search)) { user = session.user; location.replace(location.pathname); } });

  window.Sync = { init, push, needsLogin, chip, loginScreen, logout, showLogin };
})();

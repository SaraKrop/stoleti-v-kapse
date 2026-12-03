/* Přihlášení e-mailem a heslem (heslo se nastavuje odkazem z e-mailu) a ukládání postupu do Supabase.
   Hra funguje i offline: postup se drží v prohlížeči a po přihlášení se sloučí se serverem. */
(() => {
  let recovery = /type=recovery/.test(location.hash);
  const here = location.origin + location.pathname;
  const cfg = window.STOLETI_CONFIG || {};
  const ok = window.supabase && cfg.url && cfg.key;
  const sb = ok ? window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: "implicit" } }) : null;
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

  const needsLogin = () => !!sb && (recovery || (!user && !guest));

  function chip() {
    if (!sb) return "";
    return user ? `<button class="acct" onclick="Sync.logout()" title="Odhlásit ${esc(user.email)}">☁ Odhlásit</button>`
                : `<button class="acct" onclick="Sync.showLogin()">Přihlásit</button>`;
  }

  let appEl = null, done = null;
  function loginScreen(el, cb) {
    appEl = el; done = cb;
    if (recovery) return passwordScreen(el, cb);
    el.innerHTML = `<div class="login">
      <span class="logo">Století v kapse</span>
      <h2>Nastup do tramvaje</h2>
      <p>Přihlas se e-mailem a heslem. Tvůj postup se uloží a uvidíš ho na telefonu i na počítači.</p>
      <form id="lf"><input id="em" type="email" autocomplete="email" required placeholder="tvuj@email.cz"><input id="pw" type="password" autocomplete="current-password" required placeholder="Heslo" style="margin-top:10px"><button hidden></button></form>
      <button class="btn red wide" id="li">Přihlásit</button>
      <div id="lm"></div>
      <button class="lnk" id="nw">Nemám heslo nebo jsem ho zapomněla</button>
      <button class="lnk" id="su">Založit nový účet</button>
      <button class="lnk" id="lg">Hrát bez přihlášení</button>
    </div>`;
    const $ = s => el.querySelector(s), m = $("#lm");
    const say = (t, err) => { m.innerHTML = `<div class="msg ${err ? "err" : ""}">${t}</div>`; };
    const vals = () => ({ email: $("#em").value.trim(), password: $("#pw").value });
    const busy = async (b, label, fn) => { const t = b.textContent; b.disabled = true; b.textContent = label; try { await fn(); } finally { b.disabled = false; b.textContent = t; } };
    const login = e => { e && e.preventDefault(); const { email, password } = vals();
      if (!email || !password) return say("Vyplň e-mail i heslo.", true);
      busy($("#li"), "Přihlašuju…", async () => {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) return say(/confirm/i.test(error.message) ? "Nejdřív potvrď účet odkazem z e-mailu." : "E-mail nebo heslo nesedí. Pokud heslo ještě nemáš, klikni na Nemám heslo.", true);
        try { localStorage.removeItem("stoleti_guest"); } catch (e) {}
        location.replace(location.pathname);
      }); };
    $("#lf").onsubmit = login; $("#li").onclick = login;
    $("#nw").onclick = () => { const { email } = vals(); if (!email) return say("Napiš nahoru svůj e-mail.", true);
      busy($("#nw"), "Posílám…", async () => {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: here });
        say(error ? `Nepodařilo se poslat e-mail: ${esc(error.message)}` : `Poslala jsem odkaz na ${esc(email)}. Otevři ho a nastav si heslo. Pak se tady přihlas e-mailem a heslem.`, !!error);
      }); };
    $("#su").onclick = () => { const { email, password } = vals();
      if (!email || password.length < 6) return say("Vyplň e-mail a heslo aspoň o 6 znacích.", true);
      busy($("#su"), "Zakládám…", async () => {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: here } });
        if (error) return say(`Účet se nepodařilo založit: ${esc(error.message)}`, true);
        if (data.user && data.user.identities && !data.user.identities.length) return say("Tenhle e-mail už účet má. Klikni na Nemám heslo a nastav si ho.", true);
        if (data.session) { location.replace(location.pathname); return; }
        say(`Hotovo. Potvrď účet odkazem z e-mailu na ${esc(email)} (stačí kliknout, klidně v jiném prohlížeči). Pak se tady přihlas.`);
      }); };
    $("#lg").onclick = () => { guest = true; try { localStorage.setItem("stoleti_guest", "1"); } catch (e) {} cb(); };
  }

  function passwordScreen(el, cb) {
    el.innerHTML = `<div class="login">
      <span class="logo">Století v kapse</span>
      <h2>Nastav si heslo</h2>
      <p>Zvol si heslo aspoň o 6 znacích. Pak se s ním přihlásíš kdekoli, i v appce na ploše.</p>
      <form id="pf"><input id="np" type="password" autocomplete="new-password" placeholder="Nové heslo"><button hidden></button></form>
      <button class="btn red wide" id="ps">Uložit heslo</button>
      <div id="lm"></div>
    </div>`;
    const save = async e => { e && e.preventDefault();
      const pw = el.querySelector("#np").value, m = el.querySelector("#lm"), b = el.querySelector("#ps");
      if (pw.length < 6) { m.innerHTML = `<div class="msg err">Heslo musí mít aspoň 6 znaků.</div>`; return; }
      b.disabled = true; b.textContent = "Ukládám…";
      const { error } = await sb.auth.updateUser({ password: pw });
      b.disabled = false; b.textContent = "Uložit heslo";
      if (error) { m.innerHTML = `<div class="msg err">Heslo se nepodařilo uložit: ${esc(error.message)}</div>`; return; }
      recovery = false;
      m.innerHTML = `<div class="msg">Heslo je uložené. Teď se s ním můžeš přihlásit i v appce na ploše.</div>`;
      b.textContent = "Pokračovat"; b.onclick = () => location.replace(location.pathname);
    };
    el.querySelector("#pf").onsubmit = save; el.querySelector("#ps").onclick = save;
  }

  async function logout() { if (sb) await sb.auth.signOut(); user = null; guest = false; try { localStorage.removeItem("stoleti_guest"); } catch (e) {} location.reload(); }
  function showLogin() { guest = false; try { localStorage.removeItem("stoleti_guest"); } catch (e) {} loginScreen(document.getElementById("app"), () => window.goHome && window.goHome()); }


  window.Sync = { init, push, needsLogin, chip, loginScreen, logout, showLogin };
})();

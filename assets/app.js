(function () {
  "use strict";
  var D = window.COCKPIT;
  var STORE = "cockpit-entwurf-termine", VIEW = "cockpit-entwurf-ansicht", DONE = "cockpit-entwurf-erledigt", MODE = "cockpit-entwurf-kalender";
  var WEEKS_BACK = 52, WEEKS_AHEAD = 104;
  var TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  var MONATE = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];

  // ---------- Datum ----------
  function pd(s) { var p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function monday(d) { return addDays(d, -((d.getDay() + 6) % 7)); }
  function key(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function isoWeek(d) {
    var x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    x.setUTCDate(x.getUTCDate() + 4 - (x.getUTCDay() || 7));
    return Math.ceil(((x - Date.UTC(x.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
  }
  function dm(d) { return d.getDate() + "." + (d.getMonth() + 1) + "."; }
  function rangeLabel(mo) {
    var su = addDays(mo, 6);
    var a = mo.getMonth() === su.getMonth() ? mo.getDate() + "." : mo.getDate() + ". " + MONATE[mo.getMonth()];
    return a + "–" + su.getDate() + ". " + MONATE[su.getMonth()] + " " + su.getFullYear();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) { return /^(https?:\/\/|#|mailto:)/i.test(u || "") ? u : "#"; }

  var TODAY = new Date(); TODAY = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
  var THIS_MONDAY = monday(TODAY);

  // ---------- Daten ----------
  function localEvents() {
    try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; }
  }
  function saveLocal(list) { localStorage.setItem(STORE, JSON.stringify(list)); }
  function allEvents() {
    return D.events.concat(localEvents().map(function (e) { e.local = true; return e; }));
  }
  // Termine einer Spur nach Wochen (Montag als Schlüssel); mehrtägige Termine erscheinen in jeder berührten Woche
  function subsOf(e) { return e.sub ? [].concat(e.sub) : []; }
  function laneCfg(id) { return D.lanes.filter(function (l) { return l.id === id; })[0] || {}; }
  function subNames(e) {
    var cfg = laneCfg(e.lane).subs || [];
    return subsOf(e).map(function (id) {
      var m = cfg.filter(function (x) { return x.id === id; })[0]; return m ? m.name : id;
    }).join(", ");
  }
  // sub: undefined = alle Termine der Abteilung, "" = nur Termine der ganzen Abteilung, sonst eine Stufe
  function byWeek(lane, sub) {
    var map = {};
    allEvents().filter(function (e) {
      if (e.lane !== lane) return false;
      if (sub === undefined) return true;
      return sub === "" ? !subsOf(e).length : subsOf(e).indexOf(sub) >= 0;
    }).forEach(function (e) {
      var start = pd(e.date), end = e.end ? pd(e.end) : start;
      for (var m = monday(start); m <= end; m = addDays(m, 7)) {
        (map[key(m)] = map[key(m)] || []).push(e);
      }
    });
    Object.keys(map).forEach(function (k) {
      // Wichtige Ereignisse stehen in der Woche zuoberst
      map[k].sort(function (a, b) { if (!!a.important !== !!b.important) return a.important ? -1 : 1; return a.date < b.date ? -1 : a.date > b.date ? 1 : (a.time || "").localeCompare(b.time || ""); });
    });
    return map;
  }
  function holidayFor(mo) {
    var fr = addDays(mo, 4);
    for (var i = 0; i < D.holidays.length; i++) {
      var h = D.holidays[i];
      if (pd(h.from) <= fr && pd(h.to) >= mo) return h.name;
    }
    return null;
  }
  function whenLabel(e) {
    var s = pd(e.date), t = TAGE[s.getDay()] + " " + dm(s);
    if (e.end && e.end !== e.date) { var en = pd(e.end); t += "–" + TAGE[en.getDay()] + " " + dm(en); }
    return t;
  }
  function eventHtml(e, showSub) {
    var tag = showSub && e.sub ? '<span class="sub">' + esc(subNames(e)) + "</span>" : "";
    var meta = [e.time, e.place].filter(Boolean).map(esc).join(" · ");
    var docs = (e.links || []).map(function (l) {
      return '<a href="' + esc(safeUrl(l.url)) + '">' + esc(l.label) + "</a>";
    }).join("");
    var n = (e.links || []).length;
    return '<li class="event' + (e.local ? " is-local" : "") + (e.important ? " is-important" : "") + '" tabindex="0" title="' + esc(e.title) + '">' +
      '<div class="when">' + whenLabel(e) + tag + "</div>" +
      '<div class="what">' + esc(e.title) + "</div>" +
      (n ? '<span class="more" aria-label="' + n + ' Dokumente">' + n + " Dok.</span>" : "") +
      (meta ? '<div class="meta">' + meta + "</div>" : "") +
      (docs ? '<div class="docs">' + docs + "</div>" : "") + "</li>";
  }

  // ---------- Unternavigation der Abteilung ----------
  function subnav(deptId, page, topicId) {
    if (!deptId) return "";
    var topics = D.depts[deptId].topics || [], cfg = laneCfg(deptId);
    return '<nav class="subnav" data-lane="' + deptId + '" aria-label="Bereiche ' + esc(cfg.name) + '">' +
      '<a href="' + cfg.page + '"' + (page === deptId ? ' class="active" aria-current="page"' : "") + ">Übersicht</a>" +
      '<a href="kalender.html?abt=' + deptId + '"' + (page === "kalender" ? ' class="active" aria-current="page"' : "") + ">Detailkalender</a>" +
      topics.map(function (t) {
        // href = eigene Seite statt der allgemeinen Themenseite
        var on = t.href ? page === t.id : page === "thema" && topicId === t.id;
        return '<a href="' + (t.href ? esc(t.href) : "thema.html?abt=" + deptId + "&t=" + t.id) + '"' +
          (on ? ' class="active" aria-current="page"' : "") + ">" + esc(t.title) + "</a>";
      }).join("") + "</nav>";
  }

  // ---------- Kopf / Fuss ----------
  function chrome() {
    var page = document.body.dataset.page;
    var q = new URLSearchParams(location.search);
    var fixAbt = document.body.dataset.abt; // Seiten mit fester Abteilung, z.B. tub.html
    var deptId = D.depts[page] ? page : D.depts[fixAbt] ? fixAbt : (page === "thema" || page === "kalender") && D.depts[q.get("abt")] ? q.get("abt") : null;
    var items = [["index.html", "Start", "start"]]
      .concat(D.lanes.map(function (l) { return [l.page, l.short, l.id]; }));
    var nav = items.map(function (i) {
      return '<a href="' + i[0] + '"' + (page === i[2] || deptId === i[2] ? ' class="active"' + (page === i[2] ? ' aria-current="page"' : "") : "") + ">" + i[1] + "</a>";
    }).join("") +
      '<a href="' + esc(D.schulnetzUrl) + '" target="_blank" rel="noopener">Schulnetz ↗</a>' +
      '<a class="right' + (page === "pflege" ? " active" : "") + '" href="pflege.html">Termine pflegen</a>';
    var head = document.createElement("div");
    head.innerHTML =
      '<header class="top"><a class="title" href="index.html">Cockpit<small>für Lehrpersonen und Personal</small></a>' +
      '<div class="wordmark" aria-label="Campus Muristalden"><span>campus</span><span>Muristalden</span></div></header>' +
      '<nav class="nav" aria-label="Hauptnavigation">' + nav + "</nav>" + subnav(deptId, page, q.get("t"));
    document.body.prepend(head);
    var foot = document.createElement("footer");
    foot.textContent = "Entwurf mit erfundenen Beispieldaten. Termine, Links und Kontakte sind Platzhalter.";
    document.body.append(foot);
  }

  // ---------- Zeitstrahl ----------
  var scrollers = [], lastActive = null, sync = true;

  function laneHtml(lane) {
    var map = byWeek(lane.id, lane.sub), cols = "", isSub = lane.sub !== undefined;
    function ev(e) { return eventHtml(e, !isSub); }
    for (var i = -WEEKS_BACK; i <= WEEKS_AHEAD; i++) {
      var mo = addDays(THIS_MONDAY, i * 7), evs = map[key(mo)] || [], hol = holidayFor(mo);
      var cls = "week" + (i === 0 ? " is-now" : i < 0 ? " is-past" : "") + (hol ? " is-holiday" : "") +
        (evs.some(function (e) { return e.important; }) ? " has-important" : "");
      cols += '<div class="' + cls + '"' + (i === 0 ? ' data-now="1"' : "") + ">" +
        "<header><b>KW " + isoWeek(mo) + '</b><span class="range">' + rangeLabel(mo) + "</span>" +
        (i === 0 ? '<span class="badge">Diese Woche</span>' : "") + "</header>" +
        (hol ? '<div class="holiday">' + esc(hol) + "</div>" : "") +
        (evs.length ? '<ul class="events">' + evs.map(ev).join("") + "</ul>"
          : hol ? "" : '<div class="empty">Keine Einträge</div>') +
        "</div>";
    }
    return '<section class="lane' + (isSub ? " lane-sub" : "") + '" data-lane="' + lane.id + '" aria-label="Zeitstrahl ' + esc(lane.label || lane.name) + '">' +
      '<div class="lane-head">' + (isSub
        ? '<div class="lane-title">' + esc(lane.short) + "<span>" + esc(lane.name) + "</span></div>"
        : '<a href="' + lane.page + '">' + lane.short + "<span>" + esc(lane.name) + "</span></a>") +
      '<div class="lane-nav"><button type="button" data-dir="-1" aria-label="Eine Woche zurück">‹</button>' +
      '<button type="button" data-dir="1" aria-label="Eine Woche vor">›</button></div></div>' +
      '<div class="lane-scroll" tabindex="0">' + cols + "</div></section>";
  }

  function nowLeft(sc) {
    // Die aktuelle Woche steht ganz links
    return sc.querySelector("[data-now]").offsetLeft;
  }
  function goToday(smooth) {
    // Gekoppelt: nur der erste Zeitstrahl fährt, die anderen folgen über die Kopplung
    var list = smooth && sync ? scrollers.slice(0, 1) : scrollers;
    list.forEach(function (sc) { sc.scrollTo({ left: nowLeft(sc), behavior: smooth ? "smooth" : "auto" }); });
  }

  function timeline(host, lanes) {
    host.innerHTML = lanes.map(laneHtml).join("");
    scrollers = Array.prototype.slice.call(host.querySelectorAll(".lane-scroll"));
    scrollers.forEach(function (sc) {
      sc.addEventListener("scroll", function () {
        // Echo einer von uns gesetzten Position: nicht zurückspiegeln
        if (sc._expect != null && Math.abs(sc.scrollLeft - sc._expect) <= 1) { sc._expect = null; return; }
        sc._expect = null;
        lastActive = sc;
        if (!sync) return;
        scrollers.forEach(function (o) {
          if (o !== sc && Math.abs(o.scrollLeft - sc.scrollLeft) > 1) { o._expect = sc.scrollLeft; o.scrollLeft = sc.scrollLeft; }
        });
      }, { passive: true });
    });
    host.querySelectorAll(".lane-nav button").forEach(function (b) {
      b.addEventListener("click", function () {
        var sc = b.closest(".lane").querySelector(".lane-scroll");
        var w = sc.querySelector(".week").offsetWidth;
        sc.scrollBy({ left: w * Number(b.dataset.dir), behavior: "smooth" });
      });
    });
    goToday(false);
  }

  function toolbar() {
    var lbl = document.querySelector("[data-now-label]");
    if (lbl) lbl.textContent = "Heute: " + TAGE[TODAY.getDay()] + " " + TODAY.getDate() + ". " + MONATE[TODAY.getMonth()] + " " + TODAY.getFullYear() + " · KW " + isoWeek(TODAY);
    var t = document.querySelector("[data-today]");
    if (t) t.addEventListener("click", function () { goToday(true); });
    var s = document.querySelector("[data-sync]");
    if (s) s.addEventListener("change", function () {
      sync = s.checked;
      if (sync && scrollers.length) {
        var ref = lastActive || scrollers[0];
        scrollers.forEach(function (o) { if (o !== ref) o.scrollLeft = ref.scrollLeft; });
      }
    });
    // Ansicht Kompakt/Gross (Standard: kompakt), Wahl bleibt im Browser gespeichert
    // Der Detailkalender merkt sich seine Ansicht getrennt und startet gross
    var isKal = document.body.dataset.page === "kalender", viewKey = isKal ? VIEW + "-kalender" : VIEW;
    var views = document.querySelectorAll("[data-view]");
    function setView(v, keep) {
      var idx = scrollers.map(function (sc) { return sc.scrollLeft / sc.querySelector(".week").offsetWidth; });
      document.body.classList.toggle("compact", v === "compact");
      views.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === v)); });
      try { localStorage.setItem(viewKey, v); } catch (e) {}
      if (keep) scrollers.forEach(function (sc, i) {
        sc._expect = null; sc.scrollLeft = Math.round(idx[i] * sc.querySelector(".week").offsetWidth);
      });
      else goToday(false);
    }
    if (views.length) {
      var saved = null; try { saved = localStorage.getItem(viewKey); } catch (e) {}
      setView(saved === "large" || saved === "compact" ? saved : isKal ? "large" : "compact", false);
      views.forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.view, true); }); });
      // Kompakt: Klick auf einen Termin klappt Zeit, Ort und Dokumente auf
      var tl = document.querySelector("[data-timeline]");
      function toggle(ev) {
        var li = ev.target.closest(".event");
        if (!li || ev.target.closest("a") || !document.body.classList.contains("compact")) return;
        if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
        if (ev.type === "keydown") ev.preventDefault();
        li.classList.toggle("open");
      }
      tl.addEventListener("click", toggle);
      tl.addEventListener("keydown", toggle);
    }
    document.querySelectorAll("[data-kw]").forEach(function (el) { el.textContent = isoWeek(TODAY); });
  }

  // ---------- Abteilungs-Cockpit ----------
  function longDate(d) { return d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear(); }
  // Ausgaben der Wocheninfo: aktuelle Woche und frühere, ohne Ferienwochen
  function weeklyIssues(w) {
    var out = [];
    for (var i = 0; i < 30 && out.length < 12; i++) {
      var mo = addDays(THIS_MONDAY, -7 * i), day = addDays(mo, w.day - 1);
      if (day > TODAY || holidayFor(mo)) continue;
      out.push({ kw: isoWeek(mo), date: day });
    }
    return out;
  }
  function topBoxes(id) {
    var host = document.querySelector("[data-top]"), d = D.depts[id];
    if (!host) return;
    var w = d.weekly, issues = weeklyIssues(w), cur = issues[0];
    var done = {}; try { done = JSON.parse(localStorage.getItem(DONE) || "{}"); } catch (e) {}
    var todos = d.todos.slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    host.innerHTML =
      '<div class="box beige weekly"><h3>' + esc(w.title) + "</h3>" +
      (cur ? '<p><a class="biglink" href="#">' + esc(w.singular) + " KW " + cur.kw + "</a> vom " + longDate(cur.date) + "</p>" +
        '<label class="older">Frühere Ausgaben <select data-weekly>' + issues.slice(1).map(function (x) {
          return "<option>KW " + x.kw + " · " + longDate(x.date) + "</option>";
        }).join("") + '</select></label> <a href="#" data-weekly-open>Öffnen</a>'
        : "<p>Noch keine Ausgabe vorhanden.</p>") + "</div>" +
      '<div class="box todo"><h3>To do ' + esc(laneCfg(id).short) + "</h3><ul>" + todos.map(function (t) {
        var due = pd(t.due), days = Math.round((due - TODAY) / 864e5);
        var rest = days < 0 ? "überfällig" : days === 0 ? "heute" : days === 1 ? "morgen" : "noch " + days + " Tage";
        return '<li><label><input type="checkbox" data-todo="' + esc(t.id) + '"' + (done[t.id] ? " checked" : "") + "> " +
          '<span class="t">' + esc(t.title) + '</span></label><span class="due' + (days < 0 ? " late" : days <= 14 ? " soon" : "") + '">bis ' + longDate(due) + " · " + rest + "</span></li>";
      }).join("") + "</ul></div>";
    host.addEventListener("change", function (ev) {
      var c = ev.target.closest("[data-todo]"); if (!c) return;
      done[c.dataset.todo] = c.checked; try { localStorage.setItem(DONE, JSON.stringify(done)); } catch (e) {}
    });
  }
  // ---------- Themenseite (z.B. Maturaarbeiten) ----------
  function thema() {
    var q = new URLSearchParams(location.search), abt = q.get("abt"), d = D.depts[abt], host = document.querySelector("[data-thema]");
    var t = d && (d.topics || []).filter(function (x) { return x.id === q.get("t"); })[0];
    if (!t) { host.innerHTML = '<h1>Bereich nicht gefunden</h1><p><a href="index.html">Zur Startseite</a></p>'; return; }
    document.title = t.title + " – " + laneCfg(abt).short + "-Cockpit (Entwurf)";
    var re = t.match ? new RegExp(t.match, "i") : null;
    var evs = re ? allEvents().filter(function (e) {
      return e.lane === abt && re.test(e.title) && pd(e.end || e.date) >= TODAY;
    }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }).slice(0, 8) : [];
    host.innerHTML = '<div class="page-head"><h1>' + esc(t.title) + "</h1><p>" + esc(t.intro) + "</p></div>" +
      '<div class="boxes"><div class="box beige"><h3>Unterlagen auf SharePoint</h3><ul>' +
      t.links.map(function (l) { return '<li><a href="#">' + esc(l) + "</a></li>"; }).join("") + "</ul></div>" +
      (re ? '<div class="box"><h3>Nächste Termine</h3>' + (evs.length ? '<ul class="week-list">' + evs.map(function (e) {
        return '<li><span class="when">' + whenLabel(e) + " · KW " + isoWeek(pd(e.date)) + '</span><span><span class="what">' + esc(e.title) + "</span>" +
          (e.sub ? ' <span class="tag ' + esc(e.lane) + '">' + esc(subNames(e)) + "</span>" : "") + "</span></li>";
      }).join("") + "</ul>" : "<p>Keine kommenden Termine eingetragen.</p>") + "</div>" : "") + "</div>";
  }
  function dept(id) {
    var d = D.depts[id];
    topBoxes(id);
    var kl = document.querySelector("[data-kal-link]");
    if (kl) kl.href = "kalender.html?abt=" + id;
    var evs = (byWeek(id)[key(THIS_MONDAY)] || []);
    var wk = document.querySelector("[data-this-week]");
    if (wk) wk.innerHTML = evs.length ? evs.map(function (e) {
      var meta = [e.time, e.place].filter(Boolean).map(esc).join(" · ");
      return "<li" + (e.important ? ' class="is-important"' : "") + '><span class="when">' + whenLabel(e) + '</span><span><span class="what">' + esc(e.title) + "</span>" +
        (e.sub ? ' <span class="tag ' + esc(e.lane) + '">' + esc(subNames(e)) + "</span>" : "") +
        (meta ? "<br>" + meta : "") + "</span></li>";
    }).join("") : "<li>Diese Woche sind keine Termine eingetragen.</li>";
    var lg = document.querySelector("[data-links]");
    if (lg) lg.innerHTML = d.linkGroups.map(function (g, i) {
      return '<div class="box' + (i === 0 ? " beige" : "") + '"><h3>' + esc(g.title) + "</h3><ul>" +
        g.links.map(function (l) { return '<li><a href="#">' + esc(l) + "</a></li>"; }).join("") + "</ul></div>";
    }).join("") +
      '<div class="box"><h3>Ansprechpersonen</h3><ul>' + d.contacts.map(function (c) {
        return '<li class="contact"><b>' + esc(c.role) + "</b>" + esc(c.name) + " · " + esc(c.info) + "</li>";
      }).join("") + "</ul></div>";
  }

  // ---------- Pflege ----------
  function pflege() {
    var form = document.querySelector("#termin-form"), body = document.querySelector("#termin-liste"), msg = document.querySelector("#termin-msg");
    function fillSubs() {
      form.sub.innerHTML = '<option value="">Ganze Abteilung</option>' + (laneCfg(form.lane.value).subs || []).map(function (x) {
        return '<option value="' + esc(x.id) + '">' + esc(x.name) + "</option>";
      }).join("");
    }
    form.lane.addEventListener("change", fillSubs);
    function draw() {
      var list = localEvents();
      body.innerHTML = list.length ? list.map(function (e, i) {
        return "<tr><td>" + whenLabel(e) + " · KW " + isoWeek(pd(e.date)) + '</td><td><span class="tag ' + esc(e.lane) + '">' + esc(e.lane.toUpperCase()) + (e.sub ? " · " + esc(subNames(e)) : "") + "</span></td><td><b>" +
          esc(e.title) + "</b>" + (e.important ? ' <span class="tag wichtig">Wichtig</span>' : "") + "<br>" + [e.time, e.place].filter(Boolean).map(esc).join(" · ") +
          '</td><td><button class="btn" type="button" data-del="' + i + '">Löschen</button></td></tr>';
      }).join("") : '<tr><td colspan="4">Noch keine eigenen Termine erfasst.</td></tr>';
    }
    body.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-del]"); if (!b) return;
      var list = localEvents(); list.splice(Number(b.dataset.del), 1); saveLocal(list); draw();
      msg.textContent = "Termin gelöscht.";
    });
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = new FormData(form), e = { lane: f.get("lane"), date: f.get("date"), title: f.get("title").trim() };
      if (f.get("end") && f.get("end") > e.date) e.end = f.get("end");
      if (f.get("sub")) e.sub = f.get("sub");
      if (f.get("important")) e.important = true;
      if (f.get("time")) e.time = f.get("time").trim();
      if (f.get("place")) e.place = f.get("place").trim();
      if (f.get("linkLabel") && f.get("linkUrl")) e.links = [{ label: f.get("linkLabel").trim(), url: f.get("linkUrl").trim() }];
      var list = localEvents(); list.push(e);
      list.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      saveLocal(list); form.reset(); fillSubs(); draw();
      msg.textContent = "Gespeichert. Der Termin erscheint jetzt im Zeitstrahl " + e.lane.toUpperCase() + ".";
    });
    fillSubs();
    draw();
  }

  // ---------- Start ----------
  chrome();
  var page = document.body.dataset.page;
  var host = document.querySelector("[data-timeline]");
  if (host) {
    if (page === "kalender") {
      // Detailkalender: alle Termine der Abteilung zusammen oder ein Zeitstrahl pro Stufe
      var abt = new URLSearchParams(location.search).get("abt"), cfg = laneCfg(abt);
      var modes = document.querySelectorAll("[data-mode]");
      var build = function (mode, keep) {
        var idx = keep && scrollers.length ? scrollers[0].scrollLeft / scrollers[0].querySelector(".week").offsetWidth : null;
        var ls = mode === "stufen"
          ? (cfg.subs || []).map(function (x) { return { id: abt, sub: x.id, short: x.name, name: "", label: x.name }; })
          : [cfg];
        document.body.classList.toggle("dense", mode === "stufen");
        modes.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
        try { localStorage.setItem(MODE, mode); } catch (e) {}
        lastActive = null;
        timeline(host, ls);
        if (idx != null) scrollers.forEach(function (sc) {
          sc._expect = null; sc.scrollLeft = Math.round(idx * sc.querySelector(".week").offsetWidth);
        });
      };
      if (cfg.id) {
        var h = document.querySelector("[data-kal-title]");
        if (h) { h.textContent = "Detailkalender " + cfg.name; document.title = "Detailkalender " + cfg.short + " – Cockpit (Entwurf)"; }
        var savedMode = null; try { savedMode = localStorage.getItem(MODE); } catch (e) {}
        build(savedMode === "stufen" ? "stufen" : "zusammen", false);
        modes.forEach(function (b) { b.addEventListener("click", function () { build(b.dataset.mode, true); }); });
      }
    } else timeline(host, D.lanes);
  }
  toolbar();
  if (D.depts[page]) dept(page);
  if (page === "pflege") pflege();
  if (page === "thema") thema();
})();

/* Life Admin for iPhone: the small extra layer that only runs inside the iPhone app. */
(function(){
  window.LA_IPHONE = 1;
  var C = window.Capacitor, P = (C && C.Plugins) || {};
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  var HOME = location.origin + location.pathname;

  /* Google sign-in through Apple's secure sign-in sheet */
  window.LA_REDIRECT = "https://wearelifeadmin.com/";
  window.LA_nativeAuth = function(url, silent){
    if (!P.LAAuth) { window.LA_showError && LA_showError("Sign-in isn't available in this build yet."); return; }
    P.LAAuth.start({url: url}).then(function(r){
      var h = (r.url.split("#")[1] || r.url.split("?")[1] || "");
      var q = new URLSearchParams(h); var st = q.get("state") || "";
      q.set("state", st.replace(/^la-iphone\|/, ""));
      history.replaceState(null, "", HOME + "#" + q.toString()); location.reload();
    }).catch(function(){
      if (silent) { ls("la_silent_failed", "1"); location.replace(HOME); }
    });
  };

  /* Reminders on the phone itself, as well as in Google Calendar */
  var asked = false;
  function nid(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) || 1; }
  window.LA_notify = function(i){
    var LN = P.LocalNotifications; if (!LN || !i || !i.date) return;
    var at = i.time ? new Date(i.date + "T" + i.time + ":00") : new Date(i.date + "T09:00:00");
    if (!i.time) at.setDate(at.getDate() - 14);
    if (i.yearly) while (at < new Date()) at.setFullYear(at.getFullYear() + 1);
    if (at < new Date()) return;
    var go = function(){ return LN.schedule({notifications:[{id: nid((i.summary||"") + i.date + (i.time||"")), title: i.time ? (i.summary||"Reminder") : "Coming up in 2 weeks", body: i.time ? "Life Admin reminder" : (i.summary||""), schedule:{at: at, allowWhileIdle: true}}]}); };
    (asked ? Promise.resolve() : LN.requestPermissions().then(function(){ asked = true; })).then(go).catch(function(){});
  };
})();

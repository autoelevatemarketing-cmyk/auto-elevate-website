/* Google Analytics (Google tag GTM-N7CV2XPK -> GA4 G-2D1XYRKYZG) and the Meta Pixel, only after the visitor accepts.
   - Shows a small cookie banner until they choose; the choice is kept in localStorage ("aem-consent").
   - Adds a "Cookie settings" link to the footer so they can change their mind.
   - Sends named events: whatsapp_click, book_call_click, vsl_sound_on, testimonial_play.
   Include on every page:  <script src="analytics.js"></script>  */
(function(){
  var KEY = "aem-consent", TAG = "GTM-N7CV2XPK", loaded = false;

  function getChoice(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function setChoice(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }

  function loadGA(){
    if (loaded) return; loaded = true;
    window.gtag = gtag;
    gtag("consent", "default", { analytics_storage:"granted", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied" });
    gtag("js", new Date());
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtm.js?id=" + TAG;
    document.head.appendChild(s);
  }

  /* Meta Pixel 1122288688888052: same consent as GA (standard Meta base code, loaded only after Accept) */
  var PIXEL = "1122288688888052", pixelOn = false, leadSent = false;
  function loadPixel(){
    if (pixelOn) return; pixelOn = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";
    n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL);
    fbq("track", "PageView");
  }

  function loadAll(){ loadGA(); loadPixel(); }

  function track(name, params){ if (loaded) gtag("event", name, params || {}); }

  /* for page scripts (lead-form.js): both do nothing unless the visitor accepted cookies */
  window.aemTrack = track;
  window.aemPixel = function(name, params, eventID){
    if (pixelOn) fbq("track", name, params || {}, eventID ? { eventID: eventID } : undefined);
  };

  function clearTrackingCookies(){
    document.cookie.split(";").forEach(function(c){
      var n = c.split("=")[0].trim();
      if (/^(_ga|_fbp|_fbc)/.test(n)) {
        var host = location.hostname.replace(/^www\./, "");
        ["", "; domain=" + host, "; domain=." + host].forEach(function(d){
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  /* ---------- banner ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin-inline:auto;display:grid;gap:14px;padding:18px 20px;border-radius:14px;background:rgba(20,17,15,.97);border:1px solid rgba(255,255,255,.15);box-shadow:0 24px 60px rgba(0,0,0,.6);color:#F7F4F2;font-size:.88rem;line-height:1.55}" +
    ".ck p{margin:0;color:#C9C2BD}.ck a{color:#F0601F}" +
    ".ck-btns{display:flex;gap:10px;flex-wrap:wrap}" +
    ".ck-btns button{flex:1;min-width:120px;padding:11px 16px;border-radius:999px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #F0601F}" +
    ".ck-yes{background:#F0601F;color:#140703}.ck-no{background:transparent;color:#F7F4F2}" +
    ".ck-link{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer}" +
    "@media (max-width:560px){.ck{left:10px;right:10px;bottom:10px;padding:13px 14px;gap:10px;font-size:.78rem;line-height:1.45}.ck-btns button{padding:9px 12px;min-width:0}}" +
    "@media (max-width:719px){body.has-mbar .ck{bottom:calc(78px + env(safe-area-inset-bottom,0px))}}";
  document.head.appendChild(css);

  var banner;
  function showBanner(){
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "ck"; banner.setAttribute("role", "dialog"); banner.setAttribute("aria-label", "Cookie choice");
    banner.innerHTML =
      "<p>We'd like to use cookies from Google Analytics and the Meta Pixel to see which pages are useful and how our ads perform. " +
      "The site works the same either way. <a href=\"privacy.html#cookies\">Privacy policy</a></p>" +
      "<div class=\"ck-btns\"><button type=\"button\" class=\"ck-no\">Reject</button><button type=\"button\" class=\"ck-yes\">Accept</button></div>";
    banner.querySelector(".ck-yes").onclick = function(){ setChoice("granted"); hideBanner(); loadAll(); };
    banner.querySelector(".ck-no").onclick = function(){
      var was = getChoice(); setChoice("denied"); hideBanner();
      if (was === "granted") { clearTrackingCookies(); location.reload(); }
    };
    document.body.appendChild(banner);
  }
  function hideBanner(){ if (banner) { banner.remove(); banner = null; } }

  function addFooterLink(){
    var f = document.querySelector(".flinks"); if (!f) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "ck-link"; b.textContent = "Cookie settings";
    b.onclick = showBanner;
    var priv = f.querySelector('a[href="privacy.html"]');
    if (priv && priv.nextSibling) f.insertBefore(b, priv.nextSibling); else f.appendChild(b);
  }

  /* ---------- named events ---------- */
  document.addEventListener("click", function(e){
    var t = e.target; if (!t || !t.closest) return;
    var a = t.closest("a[href]");
    if (a) {
      var h = a.getAttribute("href") || "";
      var where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "page";
      if (h.indexOf("wa.me") > -1) {
        track("whatsapp_click", { link_text:(a.textContent||"").trim().slice(0,60), placement:where });
        /* one Meta event per visit: "Lead" normally; "Contact" on pages with an enquiry form, where the form sends the Lead */
        if (pixelOn && !leadSent) { leadSent = true; fbq("track", document.getElementById("lead-form") ? "Contact" : "Lead"); }
      }
      else if (h.indexOf("leadconnectorhq.com/widget/bookings") > -1) track("book_call_click", { link_text:(a.textContent||"").trim().slice(0,60), placement:where });
    }
    var s = t.closest(".vsl-sound");
    if (s) { var box = s.closest(".vsl-player"); track("vsl_sound_on", { video:(box && box.getAttribute("data-label")) || "video" }); }
  }, true);

  var lastTestimonial = "";
  document.addEventListener("play", function(e){
    var v = e.target;
    if (v && v.id === "vplayer-video") {
      var name = (v.currentSrc || v.src || "").split("/").pop().replace(/\.mp4.*$/, "");
      if (name && name !== lastTestimonial) { lastTestimonial = name; track("testimonial_play", { video:name }); }
    }
  }, true);

  /* ---------- start ---------- */
  function start(){
    addFooterLink();
    var c = getChoice();
    if (c === "granted") loadAll();
    else if (c === "denied") clearTrackingCookies();   /* GA can rewrite a cookie as the page unloads, so clear again here */
    else showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

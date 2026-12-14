/* "Get my free homepage design" form on websites.html (the sticky phone button lives in nav.js).
   Sends the enquiry as JSON to a GoHighLevel Inbound Webhook (window.AEM_FORM.webhook), like Evolve's page.
   Until a webhook is set, it falls back to opening WhatsApp with the details filled in, so no enquiry is lost.
   On success: GA4 "generate_lead", and the Meta "Lead" (only if the visitor accepted cookies, and only while
   AEM_FORM.pixelLead is true; switch that off once GoHighLevel sends Lead to Meta itself). */
(function(){
  var cfg = window.AEM_FORM || {};
  var WA = "447984164704";

  /* ---------- keep ad/campaign parameters for the visit ---------- */
  var KEYS = ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","fbclid","gclid"];
  var tracked = {};
  try { tracked = JSON.parse(sessionStorage.getItem("aem_track") || "{}"); } catch(e){}
  var qs = new URLSearchParams(location.search);
  KEYS.forEach(function(k){ if (qs.get(k)) tracked[k] = qs.get(k); });
  try { sessionStorage.setItem("aem_track", JSON.stringify(tracked)); } catch(e){}

  function cookie(n){ var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function e164(p){
    var d = String(p).replace(/[^\d+]/g, "");
    if (d.indexOf("+") === 0) return d;
    if (d.indexOf("00") === 0) return "+" + d.slice(2);
    if (d.indexOf("44") === 0) return "+" + d;
    if (d.indexOf("0") === 0) return "+44" + d.slice(1);
    return d;
  }
  function rid(){ return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2)); }

  /* ---------- the form ---------- */
  var form = document.getElementById("lead-form");
  if (form) {
    var status = document.getElementById("lead-status");
    var submit = document.getElementById("lead-submit");
    var label = submit.textContent;

    function show(kind, html){ status.className = "lf-status " + kind; status.innerHTML = html; }

    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var f = form.elements;
      var d = {
        name: f.name.value.trim(),
        business: f.business.value.trim(),
        phone: f.phone.value.trim(),
        website: f.website.value.trim()
      };
      var err = null, bad = null;
      if (d.name.length < 2) { err = "Please add your name."; bad = f.name; }
      else if (d.business.length < 2) { err = "Please add your business name."; bad = f.business; }
      else if (d.phone.replace(/\D/g, "").length < 10) { err = "Please add a phone number we can reach you on."; bad = f.phone; }
      if (err) { show("err", esc(err)); if (bad && bad.focus) bad.focus(); return; }

      var parts = d.name.split(/\s+/);
      d.first_name = parts[0]; d.last_name = parts.slice(1).join(" ");
      d.phone_e164 = e164(d.phone);
      d.request = "Free homepage design";
      d.details = ["Free homepage design request", "Business: " + d.business, d.website ? "Current website: " + d.website : "Current website: none"].join("\n");
      d.source = "Website form (autoelevatemarketing.com/websites)";
      d.page = location.href.split("#")[0];
      d.submitted_at = new Date().toISOString();
      d.event_id = "lead-" + rid();
      var fbp = cookie("_fbp"), fbc = cookie("_fbc");
      if (fbp) d.fbp = fbp;
      if (fbc) d.fbc = fbc; else if (tracked.fbclid) d.fbc = "fb.1." + Date.now() + "." + tracked.fbclid;
      Object.keys(tracked).forEach(function(k){ d[k] = tracked[k]; });

      function done(){
        form.classList.add("done");
        show("ok", "<strong style=\"font-size:1.05rem\">Thanks " + esc(d.first_name) + ", that's with us.</strong><br>We'll be in touch shortly to get your photos and details for your free homepage design. " +
          "Can't wait? <a href=\"https://wa.me/" + WA + "\" target=\"_blank\" rel=\"noopener\">Message us on WhatsApp</a>.");
        status.scrollIntoView({ behavior:"smooth", block:"center" });
        if (window.aemTrack) window.aemTrack("generate_lead", { form:"free_homepage_design" });
        if (cfg.pixelLead !== false && window.aemPixel) window.aemPixel("Lead", { content_name:"Free homepage design" }, d.event_id);
      }

      if (!cfg.webhook) {
        /* No webhook yet: hand the details to WhatsApp so the enquiry still reaches us. */
        var msg = "Hi Reuben, I'd like a free homepage design.\nName: " + d.name + "\nBusiness: " + d.business + "\nPhone: " + d.phone + (d.website ? "\nWebsite: " + d.website : "");
        window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
        done();
        return;
      }

      submit.disabled = true; submit.style.opacity = ".6"; submit.textContent = "Sending…";
      fetch(cfg.webhook, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(d) })
        .then(function(r){ if (!r.ok) throw new Error("HTTP " + r.status); done(); })
        .catch(function(){
          submit.disabled = false; submit.style.opacity = "1"; submit.textContent = label;
          show("err", "Sorry, that didn't send. Please <a href=\"https://wa.me/" + WA + "\" target=\"_blank\" rel=\"noopener\">message us on WhatsApp</a> or call 07984 164704 and we'll get straight back to you.");
        });
    });
  }
})();

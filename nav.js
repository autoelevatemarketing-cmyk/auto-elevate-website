/* Sticky "Book a call" bar on phones, shared by every page except Careers.
   Appears once you've scrolled past the hero; hidden on wider screens. */
(function(){
  if(/careers\.html$/i.test(location.pathname)) return;
  var CAL = "https://api.leadconnectorhq.com/widget/bookings/autoelevatemarketing26dd50f6-abcb-43e1-90ae-5adf391b5b48/strategy-session-eec80b29-5880-4553-b8fc-c4c3367d4502";
  var css = document.createElement("style");
  css.textContent =
    ".mbar{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;gap:8px;align-items:center;" +
    "padding:10px max(12px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));" +
    "background:rgba(10,8,7,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.12);" +
    "transform:translateY(110%);transition:transform .25s ease}" +
    ".mbar.on{transform:none}" +
    ".mbar a{display:flex;align-items:center;justify-content:center;border-radius:8px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-weight:700;font-size:.92rem;text-decoration:none;height:48px}" +
    ".mbar .mb-book{flex:1;background:#F0601F;color:#140703}" +
    ".mbar .mb-wa{width:48px;flex-shrink:0;border:1px solid rgba(255,255,255,.18);color:#F7F4F2}" +
    ".mbar .mb-wa svg{width:22px;height:22px;fill:currentColor}" +
    "@media (min-width:720px){.mbar{display:none}}" +
    "@media (max-width:719px){body.has-mbar{padding-bottom:calc(70px + env(safe-area-inset-bottom,0px))}}" +
    "@media (prefers-reduced-motion:reduce){.mbar{transition:none}}";
  document.head.appendChild(css);
  var bar = document.createElement("div");
  bar.className = "mbar";
  bar.innerHTML =
    '<a class="mb-book" target="_blank" rel="noopener" href="' + CAL + '">Book a free strategy call</a>' +
    '<a class="mb-wa" target="_blank" rel="noopener" aria-label="Message us on WhatsApp" href="https://wa.me/447984164704">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></a>';
  /* Websites page: the bar goes to the free homepage design form (WhatsApp stays as the small second button),
     and it tucks away while the form itself is on screen. */
  var form = null;
  if(/websites(\.html)?$/i.test(location.pathname)){
    var main = bar.querySelector(".mb-book");
    main.href = "#free-design"; main.removeAttribute("target"); main.removeAttribute("rel");
    main.textContent = "Get my free design";
    bar.querySelector(".mb-wa").href = "https://wa.me/447984164704?text=" + encodeURIComponent("Hi Reuben, I'd like a free homepage design for my business.");
    form = document.getElementById("free-design");
  }
  document.body.appendChild(bar);
  document.body.classList.add("has-mbar");
  function tick(){
    var on = window.scrollY > 420;
    if(on && form){ var r = form.getBoundingClientRect(); if(r.top < window.innerHeight * 0.85 && r.bottom > 80) on = false; }
    bar.classList.toggle("on", on);
  }
  window.addEventListener("scroll", tick, {passive:true}); tick();
})();

/* Mobile menu toggle shared by every page. */
(function(){
  var btn = document.querySelector(".menu"), nav = document.getElementById("nav");
  if(!btn || !nav) return;
  /* "Team login" (sales tracker) shows in the phone menu only; the footer link covers desktop. */
  var tl = document.createElement("a");
  tl.className = "team-link"; tl.href = "https://stupendous-pie-cd0c61.netlify.app/";
  tl.target = "_blank"; tl.rel = "noopener"; tl.textContent = "Team login";
  nav.appendChild(tl);
  var s = document.createElement("style");
  s.textContent = "#nav .team-link{display:none}#nav.open .team-link{display:block;color:var(--muted-2,#6F6864);font-size:.9rem;border-bottom:0}";
  document.head.appendChild(s);
  btn.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });
  nav.addEventListener("click", function(e){
    if(e.target.tagName === "A"){ nav.classList.remove("open"); btn.setAttribute("aria-expanded","false"); btn.textContent = "Menu"; }
  });
})();

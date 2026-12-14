/* Hosted walkthrough videos: start muted and looping as soon as the page loads (browsers only allow
   silent autoplay), with a "Tap for sound" button that restarts from the beginning with sound and controls.
   Markup: <div class="vsl-player" data-label="..."><video src="media/x.mp4" poster="..." muted autoplay loop playsinline preload="auto"></video></div> */
(function(){
  var css = document.createElement("style");
  css.textContent =
    ".vsl-player{position:relative;aspect-ratio:16/9;max-width:860px;margin-inline:auto;border-radius:14px;overflow:hidden;border:1px solid var(--line-2,rgba(255,255,255,.15));background:#000}" +
    ".vsl-player video{display:block;width:100%;height:100%;object-fit:cover;background:#000}" +
    ".vsl-sound{position:absolute;inset:0;display:grid;place-items:end center;border:0;padding:0 0 clamp(14px,4%,28px);background:linear-gradient(180deg,rgba(10,8,7,0) 45%,rgba(10,8,7,.55));cursor:pointer;color:#F7F4F2;font-family:inherit}" +
    ".vsl-sound span{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;background:#F0601F;color:#140703;font-weight:800;font-size:.95rem;letter-spacing:-.01em;box-shadow:0 10px 36px rgba(240,96,31,.45);animation:vsl-pulse 2.2s ease-in-out infinite}" +
    ".vsl-sound svg{width:20px;height:20px;fill:currentColor}" +
    "@keyframes vsl-pulse{50%{transform:scale(1.06)}}";
  document.head.appendChild(css);

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  document.querySelectorAll(".vsl-player").forEach(function(box){
    var v = box.querySelector("video"); if(!v) return;

    /* data-tap="1": show the poster only and download nothing until someone taps play (fast first load) */
    if (box.getAttribute("data-tap")) {
      var src = v.getAttribute("data-src");
      var t = document.createElement("button");
      t.type = "button"; t.className = "vsl-sound";
      t.setAttribute("aria-label", "Play " + (box.getAttribute("data-label") || "video"));
      t.innerHTML = "<span>" + PLAY + (box.getAttribute("data-cta") || "Play video") + "</span>";
      t.addEventListener("click", function(){
        if (src && !v.getAttribute("src")) v.setAttribute("src", src);
        v.muted = false; v.controls = true;
        var q = v.play(); if(q && q.catch) q.catch(function(){});
        t.remove();
      });
      box.appendChild(t);
      return;
    }
    v.muted = true;
    var p = v.play(); if(p && p.catch) p.catch(function(){});
    var b = document.createElement("button");
    b.type = "button"; b.className = "vsl-sound";
    b.setAttribute("aria-label", "Play " + (box.getAttribute("data-label") || "video") + " with sound");
    b.innerHTML = "<span>" + ICON + "Tap for sound</span>";
    b.addEventListener("click", function(){
      v.loop = false; v.currentTime = 0; v.muted = false; v.controls = true;
      var q = v.play(); if(q && q.catch) q.catch(function(){});
      b.remove();
    });
    box.appendChild(b);
  });
})();

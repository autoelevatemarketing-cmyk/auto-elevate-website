/* YouTube VSLs: on your own domain, a click swaps the card for the YouTube player in place.
   Anywhere else (e.g. this artifact preview, which blocks embeds) the card stays a normal link to YouTube. */
(function(){
  var own = /(^|\.)autoelevatemarketing\.(uk|com)$/i.test(location.hostname);
  if(!own) return;
  document.querySelectorAll("a[data-yt]").forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      var box = document.createElement("div");
      box.className = a.className;
      box.style.cssText = "padding:0;display:block";
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + a.getAttribute("data-yt") + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
      f.title = a.getAttribute("aria-label") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0";
      box.appendChild(f);
      a.replaceWith(box);
    });
  });
})();

(function(){
  var urls=["assets/opening.mp4","assets/episode-01.mp4","assets/episode-02.mp4"];
  var titles=["EP.00 OPENING","EP.01","EP.02"];
  var hv=document.getElementById("hv"),tv=document.getElementById("tv"),th=document.getElementById("th"),
      snd=document.getElementById("snd"),big=document.getElementById("bigp"),ttl=document.getElementById("ttl");
  hv.play().catch(function(){});
  function sound(){
    hv.muted=!hv.muted;
    snd.textContent=hv.muted?"\u25B6 Tap for sound":"\u25A0 Sound on";
    if(!hv.muted)hv.play().catch(function(){});
  }
  big.addEventListener("click",sound);
  big.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();sound();}});
  function open(i){
    hv.pause();tv.src=urls[i];ttl.textContent=titles[i];
    th.classList.add("on");tv.currentTime=0;tv.play().catch(function(){});
    document.getElementById("cl").focus();
  }
  function close(){
    th.classList.remove("on");tv.pause();tv.removeAttribute("src");tv.load();
    hv.play().catch(function(){});
  }
  [].forEach.call(document.querySelectorAll("[data-open]"),function(el){
    var i=+el.getAttribute("data-open");
    el.addEventListener("click",function(){open(i);});
  });
  document.getElementById("cl").addEventListener("click",close);
  th.addEventListener("click",function(e){if(e.target===th)close();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&th.classList.contains("on"))close();});
  var s=document.getElementById("strip");
  document.getElementById("pl").addEventListener("click",function(){s.scrollBy({left:-460,behavior:"smooth"});});
  document.getElementById("pr").addEventListener("click",function(){s.scrollBy({left:460,behavior:"smooth"});});
})();

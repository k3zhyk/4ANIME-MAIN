(function(){
  var th=document.getElementById("th"),tv=document.getElementById("tv"),
      ttl=document.getElementById("ttl"),cl=document.getElementById("cl"),
      hv=document.getElementById("hv"),last=null;
  if(!th||!tv)return;

  function open(src,title,from){
    if(hv)hv.pause();
    last=from||null;
    tv.src=src;ttl.textContent=title;
    th.classList.add("on");
    tv.currentTime=0;
    tv.play().catch(function(){});
    cl.focus();
  }
  function close(){
    th.classList.remove("on");
    tv.pause();tv.removeAttribute("src");tv.load();
    if(last)last.focus();
    if(hv)hv.play().catch(function(){});
  }

  [].forEach.call(document.querySelectorAll("[data-src]"),function(el){
    el.addEventListener("click",function(){
      open(el.getAttribute("data-src"),el.getAttribute("data-title")||"",el);
    });
  });
  cl.addEventListener("click",close);
  th.addEventListener("click",function(e){if(e.target===th)close();});
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&th.classList.contains("on"))close();
  });
})();

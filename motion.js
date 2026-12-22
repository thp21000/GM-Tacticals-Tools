"use strict";
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const localize = (fr,en) => document.documentElement.lang === "en" ? en : fr;
  const setText = (el,fr,en) => { if(el) el.textContent = localize(fr,en); };
  document.querySelectorAll(".tilt-surface").forEach(el => {
    el.addEventListener("pointermove", e => {
      if(reduced.matches || !fine.matches || e.pointerType !== "mouse") return;
      const rect=el.getBoundingClientRect();
      if(!rect.width || !rect.height) return;
      el.style.setProperty("--tilt-x", ((.5-(e.clientY-rect.top)/rect.height)*7).toFixed(2)+"deg");
      el.style.setProperty("--tilt-y", (((e.clientX-rect.left)/rect.width-.5)*8).toFixed(2)+"deg");
    });
    const clear=()=>{el.style.removeProperty("--tilt-x");el.style.removeProperty("--tilt-y");};
    el.addEventListener("pointerleave", clear);
    el.addEventListener("pointercancel", clear);
    reduced.addEventListener?.("change", clear);
  });
  if("IntersectionObserver" in window && !reduced.matches) {
    const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add("reveal-now");observer.unobserve(item.target);}}),{threshold:.12});
    document.querySelectorAll(".module,.visual-tile,.feature-card,.extension,.asset-figure").forEach(el=>observer.observe(el));
  }
  document.querySelectorAll(".motion-control").forEach(button=>{
    const card=button.closest(".depth-card");
    let paused=false, visible=true;
    const sync=()=>{
      const stopped=paused||reduced.matches;
      card.classList.toggle("motion-paused",stopped||!visible||document.hidden);
      button.setAttribute("aria-pressed",String(stopped));
      button.disabled=reduced.matches;
      const text=button.querySelector("[data-fr]");
      if(text){text.dataset.fr=stopped?"Reprendre l’animation":"Mettre en pause";text.dataset.en=stopped?"Resume motion":"Pause motion";if(reduced.matches){text.dataset.fr="Animations réduites";text.dataset.en="Reduced motion";}setText(text,text.dataset.fr,text.dataset.en);}
    };
    button.addEventListener("click",()=>{paused=!paused;sync();});
    reduced.addEventListener?.("change",sync);
    document.addEventListener("visibilitychange",sync);
    if("IntersectionObserver" in window){const o=new IntersectionObserver(([item])=>{visible=item.isIntersecting;sync();});o.observe(card);}
    document.addEventListener("gm-language",sync);
    sync();
  });
  const root=document.querySelector("[data-module-demo]");
  if(!root)return;
  const type=root.dataset.moduleDemo, q=s=>root.querySelector(s), qa=s=>Array.from(root.querySelectorAll(s));
  const live=q("[data-demo-live]");
  const announce=text=>{if(live)live.textContent=text;};
  let hp=type==="boss"?120:32, round=1, turn=0, day=12, grabbed=false, prone=false, bossStage="intro", lootIndex=-1, dialogue="", ambience="city-rain.webp";
  const lootItems=[["Potion de soin","Healing potion"],["Bourse de pièces","Coin pouch"],["Gemme taillée","Cut gemstone"],["Parchemin mystérieux","Mysterious scroll"]];
  const dialogues={rumor:["On raconte qu’une lumière étrange brille au nord depuis trois nuits.","They say a strange light has been shining to the north for three nights."],room:["Il reste une chambre à l’étage. Souhaitez-vous réserver ?","There is a room upstairs. Would you like to book it?"],menu:["Ce soir, soupe du jour et pain chaud vous attendent.","Tonight, soup of the day and warm bread await."]};
  const ambiences={"city-rain.webp":["Ville sous la pluie","Rainy city"],"forest-night.webp":["Forêt nocturne","Night forest"],"desert-night.webp":["Désert nocturne","Night desert"],"thunderstorm.webp":["Orage","Thunderstorm"]};
  const render=()=>{
    if(type==="stats"||type==="boss"){
      const max=type==="boss"?120:38;
      q("[data-hp-fill]").style.width=100*hp/max+"%";
      q("[data-hp]").textContent=hp+" / "+max+" "+localize("PV","HP");
      if(type==="boss"){q(".boss-demo").dataset.bossStage=bossStage;q("[data-boss-victory]").hidden=bossStage!=="victory";}
    }else if(type==="conditions"){
      const active={grabbed,offguard:grabbed||prone,immobilized:grabbed,prone};
      qa("[data-condition-badge]").forEach(b=>b.hidden=!active[b.dataset.conditionBadge]);
      ["grabbed","prone"].forEach(k=>q('[data-act="'+k+'"]').setAttribute("aria-pressed",String(active[k])));
    }else if(type==="initiative"){
      q("[data-round]").textContent=String(round).padStart(2,"0");
      qa("[data-demo-turn]").forEach((el,i)=>{el.classList.toggle("is-active",i===turn);if(i===turn)el.setAttribute("aria-current","step");else el.removeAttribute("aria-current");});
    }else if(type==="calendar"){
      q("[data-day]").textContent=String(day).padStart(2,"0");
      qa("[data-day-cell]").forEach((el,i)=>{const d=12+((day-12)>=7?7*Math.floor((day-12)/7):0)+i;el.textContent=String(d);el.classList.toggle("is-active",d===day);});
    }else if(type==="loot"){
      const item=lootItems[lootIndex]||["Prêt pour le tirage","Ready to roll"];setText(q("[data-loot-result]"),...item);
    }else if(type==="tavern"){
      setText(q("[data-dialogue]"),...(dialogues[dialogue]||["Que puis-je faire pour vous ?","What can I do for you?"]));
      qa("[data-act]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.act===dialogue)));
    }else if(type==="environment"){
      const img=q("[data-environment-image]"), label=ambiences[ambience];if(!img.getAttribute("src").endsWith(ambience))img.src="../../assets/"+ambience;
      img.alt=localize(...label);setText(q("[data-environment-label]"),...label);
      qa("[data-image]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.image===ambience)));
    }else{
      const input=q("input[data-act]");if(!input)return;const value=Number(input.value);
      if(type==="distance"){const x=125+value*30;q("[data-target]").setAttribute("transform","translate("+(x-365)+" 80)");const line=q("[data-line]");line.setAttribute("d","M125 205 L"+x+" 205");q("[data-distance]").textContent=(value*1.5).toLocaleString(document.documentElement.lang)+" m";}
      else if(type==="vision"){q("[data-radius]").setAttribute("r",value*10);q("[data-vision]").textContent=value.toLocaleString(document.documentElement.lang)+" m";}
      else {const factor=type==="movement"?5.5:5;["[data-radius]","[data-radius-secondary]","[data-radius-third]"].forEach((s,i)=>q(s).setAttribute("r",value*factor*(i+1)));q("[data-"+type+"]").textContent=[value,value*2,value*3].map(v=>v.toLocaleString(document.documentElement.lang)).join(" / ")+" m";}
    }
  };
  root.addEventListener("click",e=>{
    const button=e.target.closest("button[data-act]");if(!button)return;const action=button.dataset.act;
    if(type==="stats"){hp=action==="reset"?32:Math.max(0,Math.min(38,hp+(action==="damage"?-8:5)));}
    else if(type==="conditions"){if(action==="reset"){grabbed=false;prone=false;}else if(action==="grabbed")grabbed=!grabbed;else if(action==="prone")prone=!prone;}
    else if(type==="initiative"){if(action==="reset"){turn=0;round=1;}else{turn=(turn+1)%qa("[data-demo-turn]").length;if(turn===0)round++;}}
    else if(type==="boss"){if(action==="reset"){hp=120;bossStage="intro";}else if(action==="start"){hp=120;bossStage="active";}else if(action==="damage"&&bossStage==="active"){hp=Math.max(0,hp-30);if(!hp)bossStage="victory";}}
    else if(type==="calendar"){day=action==="reset"?12:(day===28?12:day+1);}
    else if(type==="loot"){if(action==="reset")lootIndex=-1;else{lootIndex=Math.floor(Math.random()*lootItems.length);const art=q(".loot-demo");art.classList.remove("is-rolling");void art.offsetWidth;art.classList.add("is-rolling");}}
    else if(type==="tavern"){if(dialogues[action])dialogue=action;}
    else if(type==="environment"){if(ambiences[button.dataset.image])ambience=button.dataset.image;}
    render();
    const status=q("[data-hp]")||q("[data-loot-result]")||q("[data-dialogue]")||q("[data-environment-label]")||q(".demo-turn.is-active")||q("[data-day]");if(status)announce(status.textContent);
  });
  root.addEventListener("input",e=>{if(e.target.matches("input[data-act]"))render();});
  document.addEventListener("gm-language",render);
  render();
})();
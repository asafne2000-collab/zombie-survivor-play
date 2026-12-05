import{A as Ct,a as $t,P as Q,S as U,e as I,b as At,c as Tt,M as tt,d as G,W as L,C as M,f as j,g as et,m as x,r as gt,R as Lt,h as V,i as Rt,j as nt,k as at,s as Ot,D as st,l as Nt,N as ot,n as rt,o as Mt,p as it,O as ct,q as Pt,t as D,H as _,u as It,v as Dt,w as _t,x as lt,y as vt,G as Ht,B as Ut,z as Bt,E as K,F as dt,T as W,I as zt,J as qt,K as Ft,L as B,Q as w,U as Gt,V as jt,X as Kt,Y as Wt,Z as ut,_ as Yt,$ as mt,a0 as ht,a1 as Vt,a2 as Zt}from"./index-GL4cr1m7.js";import{s as St,S as Xt,c as Jt}from"./FakeCloud-Cipqlxl7.js";import{fakeStore as $}from"./FakeStore-BUqGE1_m.js";function Qt(t,e){const s=`
    <div class="tm-run">
      <b>ACHIEVEMENTS · then tap 🏆 on the home screen</b>
      <select id="tm-ach-pick">${Ct.map(u=>`<option value="${u.id}">🏆 ${u.name}${u.hidden?" (hidden)":""}</option>`).join("")}</select>
      <button data-act="achOne">✓ Complete the achievement picked above</button>
      <button data-act="achAll">✓✓ Complete all achievements</button>
      <button data-act="achKills">🧟 +10,000 zombie kills</button>
      <button data-act="achGoblins">👺 +10,000 goblin kills</button>
      <button data-act="achReset">↺ Reset achievements (and lifetime counters)</button>
      <p>Completing makes it claimable: its reward is given when you tap CLAIM on the Achievements page. Reset takes back no rewards already claimed (Diamonds, skins, items).</p>
    </div>`,m=u=>(e(),u);return{html:s,actions:{achOne:()=>{const u=document.getElementById("tm-ach-pick")?.value??"";return t().testAchievements(u),m(`"${$t[u]?.name}" is complete: claim it on the Achievements page.`)},achAll:()=>(t().testAchievements("all"),m("Every achievement is complete: claim them on the Achievements page.")),achReset:()=>(t().testAchievements("reset"),m("Achievements and lifetime counters reset (rewards already claimed are kept).")),achKills:()=>(t().addStat("zombieKills",1e4),t().save(),m(`Zombie kills: ${t().data.stats.zombieKills.toLocaleString("en-US")}.`)),achGoblins:()=>(t().addStat("goblinKills",1e4),t().save(),m(`Goblin kills: ${t().data.stats.goblinKills.toLocaleString("en-US")}.`))}}}const pt={shaman:"Shaman",wolfRider:"Wolf Rider",slime:"Crystal Slime",burrower:"Burrower",hexer:"Hexer",illusionist:"Illusionist",sapper:"Sapper",drummer:"War Drummer"},Y={oak:"Cursed Oak",warchief:"Warchief",golem:"Crystal Golem",wyrm:"Cave Wyrm",witch:"Bog Witch",hydra:"Bog Hydra",siege:"Siege Engine",king:"Goblin King"},te=`
#test-menu .tm-pu select { width: 100%; }
#test-zoom .tm-pu-spawn { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
#test-zoom .tm-pu-spawn b { grid-column: 1 / -1; }
#test-zoom .tm-pu-spawn button { min-height: 44px; }
#test-zoom .tm-pu-spawn.hidden { display: none; }
`;function ee(t,e,s,m){const d=document.createElement("style");d.textContent=te,document.head.appendChild(d);const u=e.querySelector(".tm-done"),l=document.createElement("div");l.className="tm-run tm-pu",l.innerHTML=`
    <b>PARALLEL UNIVERSE</b>
    <button data-pu="unlock">🌀 Unlock all PU houses</button>
    <select data-pu-house>${Q.map((i,h)=>`<option value="${h}">Parallel ${h+1} · ${i.name}</option>`).join("")}</select>
    <select data-pu-stage>${Array.from({length:U},(i,h)=>`<option value="${h+1}">Stage ${h+1}${h===4?" · boss":h===9?" · final boss":""}</option>`).join("")}</select>
    <button data-pu="start">▶ Start PU house at this stage</button>
    <button data-pu="elf"></button>
    <p>During a PU run, tap the 🧪 tab for buttons that spawn each new enemy and boss next to you.</p>`,([...e.querySelectorAll(".tm-run")].find(i=>i.textContent?.includes("TRANSITION MAP"))??e.querySelector(".tm-done")).after(l);const c=l.querySelector('[data-pu="elf"]'),r=()=>{c.textContent=`🧝 Elf look: ${I.on?"ON":"OFF"}`};r();const p=l.querySelector("[data-pu-house]"),g=l.querySelector("[data-pu-stage]");l.addEventListener("click",i=>{const h=i.target.closest("[data-pu]")?.dataset.pu;if(h==="unlock")m().unlockAllPu(),u.textContent="Every Parallel Universe house is unlocked: their cards are after the Transition.",t.menus.show("home");else if(h==="elf")I.on=!I.on,r(),u.textContent=`The elf look is ${I.on?"on":"off"} for the next PU runs.`;else if(h==="start"){e.classList.add("hidden"),t.puStart=Number(g.value);try{t.newRun(At+Number(p.value))}finally{t.puStart=1}}});const y=document.createElement("div");y.className="tm-pu-spawn hidden",y.innerHTML=`<b>🌀 SPAWN NEW ENEMY</b>${Object.keys(pt).map(i=>`<button data-spawn="${i}">${pt[i]}</button>`).join("")}
    <b>☠ SPAWN BOSS</b>${Object.keys(Y).map(i=>`<button data-boss="${i}">${Y[i]}</button>`).join("")}`,s.appendChild(y);const A=()=>{const i=Math.random()*Math.PI*2,h=t.player;return[Math.max(-22,Math.min(22,h.x+Math.cos(i)*7)),Math.max(-22,Math.min(22,h.z+Math.sin(i)*7))]};y.addEventListener("click",i=>{const h=i.target.closest("button"),T=t.pu;if(!h||!T||t.state!=="playing")return;const[R,b]=A(),O=t.director.stage;if(h.dataset.spawn){const k=h.dataset.spawn,E=t.zombies.spawn(Tt[k].base,R,b,O);E&&(t.director.addExtra(1),T.makeSpecial(E,k))}else if(h.dataset.boss){const k=h.dataset.boss,E=t.zombies.spawn("brute",R,b,O,!0);if(E){t.director.addExtra(1);const P=Q.some(N=>N.finalBoss===k);T.makeBoss(E,k,P),t.boss=E,t.hud.showBanner(P?"FINAL BOSS":"BOSS",Y[k].toUpperCase())}}});const S=()=>{y.classList.toggle("hidden",!t.pu),requestAnimationFrame(S)};S()}const bt=["supernova","starfall","lance","swarm"];function ne(t,e,s){const m=a=>{t().data.inventory.push(...a),t().save()},d=a=>x(et[a].slot,"mythic",t().topHouse(),a),u=`
    <div class="tm-run">
      <b>MYTHIC ARMOUR · power of your highest house</b>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${tt.map(a=>`<button data-act="armor-${a}">${G[a].icon} ${G[a].name}</button>`).join("")}</div>
      <button data-act="armorSet">✨ Give full Mythic armour set (equipped)</button>
      <button data-act="skinArmor">👕 Wear a skin + full Mythic armour set</button>
      <p>The full set is one piece per slot: Crown of Echoes, Phoenix Vest, Storm Greaves, Phantom Steps, Overdrive Gauntlets. Tap an item for its power. The skin button also wears the Phoenix Warrior skin: flip "Show skin over armor" (Settings, or Equipment → 🎨 → SKINS) to see the skin or the armour.</p>
    </div>
    <div class="tm-run">
      <b>COSMIC WEAPONS</b>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${bt.map(a=>`<button data-act="cosmic-${a}">✧ ${L[a].name}</button>`).join("")}</div>
      <button data-act="puChest">🌌 Open a PU boss chest (Cosmic moment)</button>
      <button data-act="cosmicPity">🎯 Cosmic pity: counter → ${M.cosmicPity-1}</button>
      <p>The chest button opens a Parallel Universe final-boss chest that holds a Cosmic weapon for sure (it goes into your inventory). The pity button makes the next real PU final-boss chest a Cosmic one.</p>
    </div>
    <div class="tm-run">
      <b>STARLIGHT CHEST ✧ · free test opening (the shop sells it for real money)</b>
      <button data-act="starlight">✧ Open Starlight Chest (test, free)</button>
      <button data-act="starlightPity">🎯 Starlight pity: counter → ${j.pity-1}</button>
      <button data-act="starlightPity0">↺ Starlight pity: counter → 0</button>
      <p>Opens a real Starlight Chest roll with its own pity counter (at ${j.pity-1} without a Cosmic weapon, the next one is Cosmic for sure). The item goes into your inventory. Shop → OFFERS → "i" shows the odds and the counter.</p>
    </div>`,l={...Object.fromEntries(bt.map(a=>[`cosmic-${a}`,()=>(m([x("weapon","cosmic",t().topHouse(),a)]),`Added a Cosmic ${L[a].name}: Equipment → Weapon.`)])),puChest:()=>{const a=gt(t().topHouse(),0,M.cosmicPity);return t().addChest(a),e(a),""},starlight:()=>(s(t().openStarlightChest()),""),starlightPity:()=>(t().setStarlightPity(j.pity-1),"The next Starlight Chest holds a Cosmic weapon for sure."),starlightPity0:()=>(t().setStarlightPity(0),"Starlight pity counter back to 0."),cosmicPity:()=>(t().setCosmicPity(M.cosmicPity-1),"The next Parallel Universe final-boss chest holds a Cosmic weapon for sure."),...Object.fromEntries(tt.map(a=>[`armor-${a}`,()=>(m([d(a)]),`Added ${G[a].name}: Equipment → ${et[a].slot}.`)])),skinArmor:()=>{const a=t(),c="skin30";a.ownsSkin(c)||a.data.ownedSkins.push(c),a.wearSkin(c);const r=["crown","phoenix","storm","phantom","overdrive"].map(d);m(r);for(const p of r)a.equip(p);return'Wearing Phoenix Warrior with a full Mythic armour set: flip "Show skin over armor" to compare.'},armorSet:()=>{const a=["crown","phoenix","storm","phantom","overdrive"].map(d);m(a);for(const c of a)t().equip(c);return"Added and equipped a full Mythic armour set."}};return{html:u,actions:l}}const ae=[["wooden","Wooden"],["silver","Silver"],["gold","Gold"],["boss","Boss chest"],["mythic","Mythic Chest"],["pu","PU boss chest"],["starlight","Starlight Chest"]],se=[...Lt,"diamonds"],oe=["common","rare","diamonds","epic","rare","legendary","common","mythic","epic","cosmic"],re=["tesla","plasma","frost","blackhole","dragon"],ie=["supernova","starfall","lance","swarm"],H=t=>t[Math.floor(Math.random()*t.length)];function ce(t,e){const s=`
    <div class="tm-run">
      <b>CHEST OPENING PREVIEW · nothing is given</b>
      <select data-chest-kind>${ae.map(([l,a])=>`<option value="${l}">📦 ${a}</option>`).join("")}</select>
      <select data-chest-result>${se.map(l=>`<option value="${l}">✨ Result: ${l==="diamonds"?"Diamonds":l[0].toUpperCase()+l.slice(1)}</option>`).join("")}</select>
      <button data-act="chestPreview">▶ Play the opening</button>
      <button data-act="chestTen">🔟 Open 10 in a row (mixed results)</button>
      <p>Any chest with any result, also ones it could never hold. No item, Diamonds or pity counter changes. Tap during an opening to skip to the item.</p>
    </div>`,m=l=>document.querySelector(`#test-menu ${l}`)?.value??"",d=(l,a)=>{const c=t().topHouse();let r=null;a==="cosmic"?r=x("weapon","cosmic",c,H(ie)):a==="mythic"?r=Math.random()<.5?x("weapon","mythic",c,H(re)):x(H(V.filter(g=>g!=="weapon")),"mythic",c):a!=="diamonds"&&(r=x(H(V),a,c));const p=l==="mythic"?Rt.diamonds:M.diamonds[Math.min(c,M.diamonds.length-1)];return{id:-1,kind:l==="pu"?"boss":l,house:c,item:r,cosmic:l==="pu"||void 0,diamonds:r?0:Math.round(p[0]+Math.random()*(p[1]-p[0]))}};return{html:s,actions:{chestPreview:()=>{const l=m("[data-chest-kind]"),a=m("[data-chest-result]");return e([d(l,a)],()=>d(l,a)),""},chestTen:()=>{const l=m("[data-chest-kind]");return e(oe.map(a=>d(l,a)),null),""}}}}function le(t,e){return{html:`
    <div class="tm-run">
      <b>SKIN CHEST · ${nt.length} skins inside</b>
      <button data-act="skinChest">👕 Open Skin Chest (free)</button>
      <button data-act="skinChestAll">✓ Own all chest skins</button>
      <button data-act="skinPity">🎯 Skin pity: counter → ${at.pity-1}</button>
      <button data-act="cosmicSkins">✧ Unlock Cosmic skins</button>
      <p>The free chest is a real roll (a skin you don't own, the pity counter moves; no Diamonds taken). "Own all chest skins" makes the shop's button say "All collected". The pity button makes the next Skin Chest Legendary or Mythic. Lock everything again with "Lock all skins again".</p>
    </div>`,actions:{skinChest:()=>e()?"":'You own every skin in the Skin Chest. Use "Lock all skins again" to start over.',skinChestAll:()=>(t().ownAllChestSkins(),`You own all ${nt.length} chest skins: the shop's Skin Chest now says "All collected".`),skinPity:()=>(t().setSkinPity(at.pity-1),Ot(t().data.ownedSkins).some(d=>d.rarity==="legendary"||d.rarity==="mythic")?"The next Skin Chest gives a Legendary or Mythic skin for sure.":"Counter set, but you already own every Legendary and Mythic chest skin."),cosmicSkins:()=>(t().unlockCosmicSkins(),"The 3 Cosmic skins are yours: Equipment → 🎨 → SKINS (bottom group).")}}}function de(t){const e=`
    <div class="tm-run">
      <b>DAILY GIFT · 📅 on the home screen</b>
      <button data-act="giftNext">⏭ Next day (today's gift again)</button>
      <button data-act="giftDay7">🎁 Jump to day 7 (welcome chest)</button>
      <button data-act="giftDay7b">🎁 Jump to day 7 (normal chest)</button>
      <button data-act="giftReset">↺ Reset the row</button>
      <p>"Next day" acts as if a new day began: the gift can be claimed again and the row stays where it is. The welcome
      chest is the first day-7 chest ever (${Math.round(st.firstMythic*100)}% Mythic), later ones are ${Math.round(st.mythic*100)}%.</p>
    </div>`,s=()=>t().data.dailyGift;return{html:e,actions:{giftNext:()=>(t().setDailyGift(s().day,!0),`Today's gift is waiting again: day ${s().day+1}.`),giftDay7:()=>(t().setDailyGift(6,!0,0),"Day 7 is waiting, with the welcome odds."),giftDay7b:()=>(t().setDailyGift(6,!0,Math.max(1,s().weeks)),"Day 7 is waiting, with the normal odds."),giftReset:()=>(t().setDailyGift(0,!0,0),"The row starts at day 1 again, never claimed.")}}}function ue(t,e){return{html:`
    <div class="tm-run">
      <b>REDEEM CODES · ⚙️ Settings → 🎟️ Redeem code</b>
      <button data-act="codesReset">↺ Reset redeemed codes</button>
      <button data-act="shaniSkin">💗 Unlock Shani's skin</button>
      <button data-act="shaniHearts">💗 Replay the hearts celebration</button>
      <button data-act="adminSkins">⚔️👑 Unlock Asaf's skins</button>
      <button data-act="adminKnight">⚔️ Replay the knight celebration</button>
      <button data-act="adminTyrant">👑 Replay the tyrant celebration</button>
      <button data-act="adminBoth">⚔️👑 Replay both + the choice</button>
      <button data-act="ninjaSkin">🥷 Unlock the two secret ninjas</button>
      <p>Codes (by id; the codes themselves are kept privately, only their hashes are in the files): ${Nt.map(d=>`<b>${d.id}</b>${d.expires?" (expired example)":""}`).join(", ")}. Each works once per player; "Reset" lets you use them again (rewards already given stay).</p>
    </div>`,actions:{codesReset:()=>(t().resetRedeemedCodes(),"Every code can be redeemed again."),shaniSkin:()=>(t().giveSkin(Mt),`Shani's capybara is yours: Equipment → 🎨 → SKINS (top). Lock it again with "Lock all skins again".`),shaniHearts:()=>(e.shani(),""),adminSkins:()=>{const d=t();return d.data.redeemedCodes=d.data.redeemedCodes.filter(u=>u!==rt),d.grantCode(rt),`Asaf's Shining Knight and Ashen Tyrant are yours: Equipment → 🎨 → SKINS (top), and ⚙️ shows "Admin skin effects".`},adminKnight:()=>(e.admin("knight"),""),adminTyrant:()=>(e.admin("tyrant"),""),adminBoth:()=>(e.admin(),""),ninjaSkin:()=>{const d=t();return d.data.redeemedCodes=d.data.redeemedCodes.filter(u=>u!==ot),d.grantCode(ot),'The two secret ninjas are yours: Equipment → 🎨 → SKINS (top). "Reset redeemed codes" + reload locks them again.'}}}}const me=[["","▶ Play the placeholder video"],["rewarded","✓ Rewarded (skip the video)"],["closed_early","✕ Closed early"],["failed","⚠ Failed"],["unavailable","⛔ Unavailable"]];function he(t,e){const s=document.createElement("div");s.className="tm-drops",s.innerHTML=`<b>💖 VIDEO REVIVE</b>
    <button data-rv-test="die">💀 Die now</button>
    <button data-rv-test="reset">↺ Reset revive for this run</button>
    <select data-rv-test="ad" aria-label="Ad result" style="grid-column: 1 / -1; min-height: 44px; border-radius: 8px; background: #2b3524; color: inherit; font: 800 12px system-ui, sans-serif;">
      ${me.map(([l,a])=>`<option value="${l}">Ad result: ${a}</option>`).join("")}
    </select>
    <span data-rv-test="info" style="grid-column: 1 / -1; font-size: 11px; color: #9fb196; text-align: center;"></span>`,e.appendChild(s);const m=s.querySelector('[data-rv-test="info"]'),d=s.querySelector("select");d.value=it.force??"",d.addEventListener("change",()=>{it.force=d.value||null});const u=l=>{m.textContent=l};s.querySelector('[data-rv-test="die"]').addEventListener("click",()=>{if(t.state!=="playing"||t.dying>=0)return u("Only during a run.");const l=t.player;for(let a=0;a<30&&t.dying<0&&l.hp>0;a++)l.iframe=0,t.supply.shieldT=0,t.hurtPlayer(l.maxHp*1e3);u(t.dying>=0?`Dying… (revives used this run: ${t.revive.used})`:"Saved by Second Wind / Phoenix: tap again."),t.dying>=0&&e.classList.add("hidden")}),s.querySelector('[data-rv-test="reset"]').addEventListener("click",()=>{t.revive.used=0,u("This run can revive again.")})}function pe(t,e){const s=[["paySuccess","success","✅ Success"],["payCancel","cancel","✖ Cancel"],["payFail","fail","⚠ Fail"],["payPending","pending","⏳ Pending"],["payClosed","closed","💥 Paid, app closes before the grant"]];let m=ct[0].id;const d=`
    <div class="tm-run">
      <b>PAYMENTS · TEST STORE (no real money)</b>
      <select data-pay="offer">${ct.map(a=>`<option value="${a.id}">${a.icon} ${a.name} · ${a.price}</option>`).join("")}</select>
      ${s.map(([a,,c])=>`<button data-act="${a}">${c}</button>`).join("")}
      <button data-act="payClosedAfter">💥 Granted, app closes before the store is told</button>
      <button data-act="payDouble">👆👆 Double tap (two buys at once)</button>
      <button data-act="payPendingOk">✔ Pending payments go through now</button>
      <button data-act="payPendingDrop">✖ Pending payments never arrive</button>
      <button data-act="payRedeliver">🔁 Store sends the last purchase again</button>
      <button data-act="payBundleAgain">⚔️ Try to buy the one-time bundle again</button>
      <button data-act="payNewPhone">📱 New phone: this save forgets the bundle, then Restore</button>
      <button data-act="payReset" class="tm-danger">↺ Clear purchase history + test store</button>
      <p>Pick an offer, then an answer: the shop's real purchase screen opens and the test store answers by itself. Buying from the shop without these buttons shows the test sheet instead. The "app closes" buttons reload the page; the purchase must then arrive by itself, once.</p>
    </div>`;setTimeout(()=>{const a=document.querySelector('[data-pay="offer"]');a?.addEventListener("change",()=>m=a.value)},0);const u=()=>t().data.purchases.length,l={...Object.fromEntries(s.map(([a,c])=>[a,()=>($.nextAnswer=c,e.buyThroughShop(m),"")])),payClosedAfter:()=>($.nextAnswer="success",$.closeBeforeFinish=!0,e.buyThroughShop(m),""),payDouble:()=>{const a=u();$.nextAnswer="success";const c=e.purchases();return Promise.all([c.buy(m),c.buy(m)]).then(([r,p])=>{const g=document.querySelector("#test-menu .tm-done");g&&(g.textContent=`First: ${r.status}, second: ${p.status}. Purchases granted: ${u()-a} (must be 1).`)}),"Buying twice at once…"},payPendingOk:()=>`${$.payPending()} pending payment(s) went through. They are delivered at once (close this menu to see them).`,payPendingDrop:()=>`${$.dropPending()} pending payment(s) dropped. Restart the game to see them gone from Settings → Purchases.`,payRedeliver:()=>{const a=t().data.purchases,c=a[a.length-1];if(!c)return"Buy something first.";const r=u(),p=t().data.diamonds;return $.undeliver(c.id)?(e.purchases().restore().then(g=>{const y=document.querySelector("#test-menu .tm-done");y&&(y.textContent=`Store sent ${Pt[c.product]?.name??c.product} again: ${g.delivered} delivered, purchases ${r} → ${u()}, Diamonds ${p} → ${t().data.diamonds} (both must stay the same).`)}),"Asking the store again…"):"The last purchase is not in the test store."},payBundleAgain:()=>{const a=u();return e.purchases().buy("warrior_bundle").then(c=>{const r=document.querySelector("#test-menu .tm-done");r&&(r.textContent=`Answer: ${c.status}. Purchases granted: ${u()-a} (must be 0 once you own it).`)}),"Trying to buy the bundle…"},payNewPhone:()=>{const a=t().data;if(!a.purchases.filter(p=>p.product==="warrior_bundle").length)return"Buy the bundle first.";a.purchases=a.purchases.filter(p=>p.product!=="warrior_bundle"),t().save();const r=a.coins;return e.purchases().restore().then(async p=>{const g=await e.purchases().restore(),y=document.querySelector("#test-menu .tm-done"),A=t().data.purchases.filter(S=>S.product==="warrior_bundle").length;y&&(y.textContent=`Restore 1: ${p.delivered} delivered, restore 2: ${g.delivered}. Bundle in this save: ${A} (must be 1), coins +${t().data.coins-r} (must be 5,000). Close this menu to see it.`)}),"Restoring…"},payReset:()=>(t().data.purchases=[],t().save(),$.clear(),"Purchase history and the test store are empty: the one-time bundle is back on the shelf.")};return{html:d,actions:l}}const be=t=>It[Dt[t]].name.replace(/^THE /,"").toLowerCase().replace(/\b\w/g,e=>e.toUpperCase()),Z="zs.dev.check102";function ye(t,e,s){const m=`
    <div class="tm-run">
      <b>THE DESCENT</b>
      <button data-act="descentUnlock">🔥 Unlock The Descent</button>
      <div class="tm-row">${Array.from({length:D.stages},(c,r)=>`<button data-act="descent-${r+1}">▶ Stage ${r+1}</button>`).join("")}</div>
      <button data-act="descentGate">🚪 Stage 5, boss beaten: the Gate opens</button>
      <button data-act="gateVideo">▶ Gate of Hell video</button>
      <p>Stages 1-5: a Descent run from that stage, with your gear and talents. The Gate button clears The Descent on this test save and opens the Gate; walk through it (the Gate of Hell video plays). The video button plays it from here with an FPS readout (frames a second, ms a frame, graphics level, second), no rewards, then home.</p>
    </div>
    <div class="tm-run">
      <b>HELL MAPS</b>
      <button data-act="hellUnlock">🔥 Unlock all four Hell maps</button>
      <label>Stage <select data-hell-stage>${Array.from({length:U},(c,r)=>`<option value="${r+1}">${r+1}</option>`).join("")}</select></label>
      <div class="tm-row">${_.map((c,r)=>`<button data-act="hell-${r}">▶ ${c.name}</button>`).join("")}</div>
      <div class="tm-row">${_.map((c,r)=>`<button data-act="hellboss-${r}">☠ ${be(r)}</button>`).join("")}</div>
      <p>Starts a run on that Hell map at the stage picked, with your gear and talents (Goblin King's Fortress's army as demons, with its numbers). Unlock: all four stops show after The Descent on the home screen. ☠: starts that boss's map at stage 10 with the boss already there (no wave first).</p>
    </div>
    <div class="tm-run">
      <b>SAVE SAFETY</b>
      <button data-act="save102">📥 Load a 1.0.2 test save</button>
      <button data-act="check102">🔍 Check this save against 1.0.2</button>
      <p>Load: replaces the test save with a full save written by the live game 1.0.2 (every house, gear, skins, titles, talents...), reloads, and shows the check. The live game's save is never touched.</p>
    </div>`,d=c=>{s(),t.transitionStart=c;try{t.newRun(_t)}finally{t.transitionStart=1}return""},u=c=>{const r=document.querySelector("[data-hell-stage]");s(),t.puStart=Number(r?.value??1)||1;try{t.newRun(lt+c)}finally{t.puStart=1}return""},l=c=>{s(),t.puStart=U;try{t.newRun(lt+c)}finally{t.puStart=1}const r=t.player,p=t.zombies.spawn("brute",r.x,r.z-9,U,!0);return p&&t.pu?.hell&&(t.director.bossPending=!1,t.boss=p,t.hud.showBanner("FINAL BOSS",t.pu.makeHellBoss(p))),""},a={hellUnlock:()=>(e().unlockHell(),"All four Hell maps unlocked: their stops are after The Descent on the home screen."),...Object.fromEntries(_.map((c,r)=>[`hell-${r}`,()=>u(r)])),...Object.fromEntries(_.map((c,r)=>[`hellboss-${r}`,()=>l(r)])),descentUnlock:()=>(e().unlockDescent(),`${D.name} unlocked: its stop is after Goblin King's Fortress on the home screen.`),...Object.fromEntries(Array.from({length:D.stages},(c,r)=>[`descent-${r+1}`,()=>d(r+1)])),descentGate:()=>(d(D.stages),t.zombies.clear(),t.descentCleared(),""),gateVideo:()=>(s(),Ht.fps=!0,t.playGateVideoTest(),""),save102:()=>(e().save=()=>{},localStorage.setItem(vt,Xt),sessionStorage.setItem(Z,"1"),location.reload(),"Loading the 1.0.2 save…"),check102:()=>St(e().data)};return{html:m,actions:a}}function fe(t){return sessionStorage.getItem(Z)!=="1"?null:(sessionStorage.removeItem(Z),`Loaded the 1.0.2 test save.
${St(t.data)}`)}const ge=`
/* A slim tab on the left edge, beside the character on the home screen: never over the top bar, cards or HUD. */
#test-ribbon {
  position: absolute; left: var(--safe-left, 0px); top: 34%; translate: 0 -50%; z-index: 40;
  writing-mode: vertical-rl; rotate: 180deg; font: 900 11px/1 system-ui, sans-serif; letter-spacing: 2px;
  color: #1a0f00; background: #ffb020; padding: 10px 6px; min-width: 26px; border: 0; border-radius: 8px 0 0 8px; /* (rotated: the right side ends up rounded) */
  box-shadow: 0 2px 8px rgba(0,0,0,0.4); white-space: nowrap; cursor: pointer;
}
#test-menu .tm-label { font: 700 11px system-ui, sans-serif; color: #ffb020; text-align: center; word-break: break-all; }
/* Taller than a phone screen: it scrolls (the card's auto margins centre it when it fits, without clipping its top when it doesn't). */
#test-menu {
  position: absolute; inset: 0; z-index: 41; display: grid; justify-items: center; padding: 16px; background: rgba(0,0,0,0.65);
  overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y;
}
#test-menu.hidden { display: none; }
#test-menu .tm-card {
  margin-block: auto; width: 100%; max-width: 340px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: 16px;
  background: #1b2116; border: 2px solid #ffb020; color: #eaf2e3; font: 14px system-ui, sans-serif;
}
#test-menu h3 { margin: 0; font-size: 16px; letter-spacing: 2px; color: #ffb020; text-align: center; }
#test-menu p { margin: 0; font-size: 12px; color: #9fb196; text-align: center; }
#test-menu button {
  appearance: none; min-height: 44px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.2);
  background: #2b3524; color: inherit; font: 800 14px system-ui, sans-serif; cursor: pointer;
}
#test-menu button.tm-close { background: transparent; color: #9fb196; }
#test-menu button.tm-danger { background: #4a1f1f; }
#test-menu select { min-height: 44px; border-radius: 10px; background: #2b3524; color: inherit; font: 800 14px system-ui, sans-serif; border: 1px solid rgba(255,255,255,0.2); padding: 0 8px; }
#test-menu .tm-run { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 12px; background: rgba(255,176,32,0.08); }
#test-menu .tm-run b { font-size: 12px; color: #ffb020; text-align: center; letter-spacing: 1px; }
#test-menu button.tm-on { background: #6b4a0a; border-color: #ffd84a; }
#test-menu .tm-done { min-height: 16px; font-size: 12px; color: #6dff7a; text-align: center; }
/* Camera zoom: a row in the menu, and the same slider in a small panel the tab opens during a run. */
.tm-zoom { display: flex; flex-direction: column; gap: 4px; }
.tm-zoom input { width: 100%; height: 44px; margin: 0; accent-color: #ffb020; touch-action: pan-x; }
.tm-zoom .tm-zoom-val { font: 800 13px system-ui, sans-serif; color: #ffd84a; text-align: center; }
.tm-zoom button { min-height: 36px !important; font-size: 12px !important; }
#test-zoom {
  position: absolute; left: calc(var(--safe-left, 0px) + 30px); top: 50%; translate: 0 -50%; z-index: 40; width: min(240px, 70vw);
  max-height: calc(100% - 24px - var(--safe-top, 0px) - var(--safe-bottom, 0px)); overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y;
  padding: 8px 10px; border-radius: 12px; background: rgba(27,33,22,0.92); border: 2px solid #ffb020; color: #eaf2e3;
  font: 12px system-ui, sans-serif;
}
#test-zoom.hidden { display: none; }
/* Shown in the in-run HUD while a test arena is on (world/CleanArena.ts). */
#test-arena-tag {
  position: absolute; left: 50%; bottom: calc(var(--safe-bottom, 0px) + 8px); translate: -50% 0; padding: 3px 8px; border-radius: 6px;
  background: rgba(255,176,32,0.85); color: #1a0f00; font: 900 10px/1.2 system-ui, sans-serif; letter-spacing: 1px; white-space: nowrap;
}
#test-arena-tag:empty { display: none; }
#test-zoom b { font-size: 11px; color: #ffb020; letter-spacing: 1px; text-align: center; }
#test-zoom button { appearance: none; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: #2b3524; color: inherit; font: 800 12px system-ui, sans-serif; }
#test-zoom .tm-drops { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
#test-zoom .tm-drops b { grid-column: 1 / -1; }
#test-zoom .tm-drops button { min-height: 44px; }
#test-zoom .tm-drops button[data-drop=""] { grid-column: 1 / -1; }
`,yt=jt(`zs.camzoom@${B}`),wt=.8,xt=2,ft=`<div class="tm-zoom"><b>📷 CAMERA ZOOM</b>
  <input type="range" min="${wt}" max="${xt}" step="0.02" aria-label="Camera zoom">
  <span class="tm-zoom-val"></span>
  <button data-zoom="default">Back to default (×${B.toFixed(2)})</button></div>`,ve=[["common","pistol"],["rare","crossbow"],["epic","flamethrower"]];function ke(t){const e=t,s=()=>e.save,m=document.getElementById("app")??document.body,d=Qt(s,()=>e.menus.current&&e.menus.show(e.menus.current)),u=ne(s,n=>{i.classList.add("hidden"),e.menus.chests.show([n],()=>e.menus.show("home"))},n=>{i.classList.add("hidden"),e.menus.chests.showBought(n,null,()=>e.menus.show("home"))}),l=le(s,()=>{const n=e.menus.shop.openFreeSkinChest(()=>e.menus.show("home"));return n&&i.classList.add("hidden"),n}),a=de(s),c=Jt(s),r=ue(s,{shani:()=>{i.classList.add("hidden"),e.celebrateShani()},admin:n=>{i.classList.add("hidden"),e.celebrateAdmin(n)}}),p=pe(s,{purchases:()=>e.menus.purchases,buyThroughShop:n=>{i.classList.add("hidden"),e.menus.show("shop"),e.menus.offers.open(Ft[n]),document.querySelector(".offer-screen .offer-pay")?.click()}}),g=ye(e,s,()=>i.classList.add("hidden")),y=ce(s,(n,o)=>{i.classList.add("hidden"),e.menus.chests.preview(n,o)}),A=document.createElement("style");A.textContent=ge,document.head.appendChild(A);const S=document.createElement("button");S.id="test-ribbon",S.textContent="🧪 TEST VERSION",S.title="Test menu (home screen)",m.appendChild(S);const i=document.createElement("div");i.id="test-menu",i.className="hidden",i.innerHTML=`
    <div class="tm-card">
      <h3>🧪 TEST MENU</h3>
      <div class="tm-label">${Ut}${`<br>Published ${new Date(Bt).toLocaleString()}`}</div>
      <p>Only in this test version. It changes the test save, never the live game.</p>
      <button data-act="houses">🔓 Unlock all houses</button>
      <button data-act="coins">🪙 +10,000 coins</button>
      <button data-act="scrap">🔩 +5,000 Scrap</button>
      <button data-act="diamonds">💎 +10,000 Diamonds</button>
      <button data-act="missionsDone">📋 Complete all missions</button>
      <button data-act="missionsReset">↺ Reset missions</button>
      <button data-act="sets">🔀 Add merge sets (3 identical items, every slot)</button>
      <button data-act="weapons">🔫 Add one of every weapon</button>
      <button data-act="chests">🎁 Add 3 boss chests</button>
      <button data-act="skinsAll">👕 Unlock all skins</button>
      <button data-act="skinsNone">🔒 Lock all skins again</button>
      <div class="tm-run">
        <b>SHOP PITY · the next chest bought is the guaranteed one</b>
        ${K.map(n=>`<button data-act="pity-${n.id}">🎯 ${n.name}: counter → ${n.pity-1}</button>`).join("")}
        <button data-act="pity-reset">↺ All pity counters → 0</button>
      </div>
      ${p.html}
      ${y.html}
      ${l.html}
      ${a.html}
      ${c.html}
      ${r.html}
      ${u.html}
      <div class="tm-run">
        <b>NEXT RUNS</b>
        <select data-run="weapon"><option value="">🔫 Weapon: the equipped one</option>${dt.map(n=>`<option value="${n}">🔫 Weapon: ${L[n].name}</option>`).join("")}</select>
        <button data-act="maxAll">⭐ Max all upgrades: OFF</button>
      </div>
      <div class="tm-run">
        <b>TEST ARENA · every house, next runs</b>
        <button data-act="arenaMap"></button>
        <button data-act="arenaObstacles"></button>
        <p>Clean: flat grey floor, plain grey obstacles (same places and size), no scenery or fog. Zombies, stages and balance are the real house.</p>
      </div>
      ${d.html}
      <div class="tm-run">
        <b>TRANSITION MAP</b>
        <button data-act="transitionUnlock">🚧 Unlock transition map</button>
        <div class="tm-row">${Array.from({length:W.stages},(n,o)=>`<button data-act="transition-${o+1}">▶ Stage ${o+1}</button>`).join("")}</div>
        <p>Starts a transition run at that stage, with your gear and talents (no level-ups yet: try ⭐ Max all upgrades).</p>
        <div class="tm-row"><button data-act="cutscene-storm">🚢 Play ship cutscene</button><button data-act="cutscene-classic">🚢 Play ship cutscene (classic)</button></div>
        <div class="tm-row"><button data-act="worldClearReplay">🎉 Replay world-clear celebration</button><button data-act="worldBonusReset">↺ Reset first-clear bonus</button></div>
        <p>The cutscenes and the replay give no rewards (the replay's chest is only played). After a reset, the bonus comes again on the next clear of stage 5, or on the next start (PLAY on the title screen) if the map is already cleared. What it gave before stays.</p>
      </div>
      ${g.html}
      <div class="tm-run">${ft}<p>During a run, tap the 🧪 tab for this slider, the supply-drop buttons and 💖 VIDEO REVIVE (die now, the ad's answer, reset).</p></div>
      <div class="tm-run"><b>📉 GRAPHICS</b><div class="tm-row"><button data-act="gfx-log">Show the log</button><button data-act="gfx-lose">Lose graphics for 2 s</button><button data-act="gfx-gone">Lose them for good</button></div></div>
      <button data-act="reset" class="tm-danger">🗑️ Reset the test save</button>
      <div class="tm-done" style="white-space:pre-wrap;word-break:break-word"></div>
      <button data-act="close" class="tm-close">CLOSE</button>
    </div>`,m.appendChild(i);const h=i.querySelector(".tm-done"),T=fe(s());T&&(i.classList.remove("hidden"),h.textContent=T);const R=n=>{s().data.inventory.push(...n),s().save()},b={weapon:"",maxAll:!1},O=i.querySelector('[data-act="maxAll"]'),k=i.querySelector('[data-run="weapon"]');k.addEventListener("change",()=>{b.weapon=k.value,h.textContent=b.weapon?`Next runs use the ${L[b.weapon].name}.`:"Next runs use the equipped weapon."});const E=e.newRun.bind(e);e.newRun=n=>{if(e.loadoutOverride=null,b.weapon){const o=L[b.weapon],f=o.minRarity==="mythic"||o.minRarity==="legendary"||o.minRarity==="cosmic"?o.minRarity:"epic";e.loadoutOverride={...s().loadout(),weapon:x("weapon",f,s().topHouse(),b.weapon)}}if(E(n),!!b.maxAll){for(const o of Vt)if(Number.isFinite(o.max))for(;e.upgrades.levels[o.id]<o.max;)e.applyUpgrade(o.id);for(const o of Zt(e.upgrades.style))for(;(e.upgrades.perks[o.id]??0)<5;)e.applyUpgrade(o.id);e.pendingLevelUps=Math.max(e.pendingLevelUps,1)}};const P=e.toHome.bind(e);e.toHome=()=>{b.weapon&&(e.loadoutOverride=null),P()},zt();const N=document.createElement("div");N.id="test-arena-tag",document.getElementById("hud")?.appendChild(N);const z=()=>{const n=i.querySelector('[data-act="arenaMap"]'),o=i.querySelector('[data-act="arenaObstacles"]');n.textContent=`🗺️ Map: ${w.map==="clean"?"Clean":"Normal"}`,n.classList.toggle("tm-on",w.map==="clean"),o.textContent=`🪨 Obstacles: ${w.obstacles?"ON":"OFF"}`,o.classList.toggle("tm-on",!w.obstacles),N.textContent=Gt()};z();const kt={...u.actions,...y.actions,...p.actions,...g.actions,...l.actions,...a.actions,...c.actions,...r.actions,arenaMap:()=>(w.map=w.map==="clean"?"normal":"clean",ht(),z(),w.map==="clean"?"Next runs use the clean arena (every house).":"Next runs use the normal maps."),arenaObstacles:()=>(w.obstacles=!w.obstacles,ht(),z(),w.obstacles?"Obstacles are back from the next run.":"Next runs have no obstacles (every house)."),...d.actions,maxAll:()=>(b.maxAll=!b.maxAll,O.textContent=`⭐ Max all upgrades: ${b.maxAll?"ON":"OFF"}`,O.classList.toggle("tm-on",b.maxAll),b.maxAll?"Next runs start with every upgrade and weapon perk maxed: Elite cards at once.":"Max all upgrades is off."),houses:()=>{for(const n of s().data.houses)n.unlocked=!0;return s().save(),`All ${ut.length} houses unlocked.`},coins:()=>(s().addCoins(1e4),"+10,000 coins."),scrap:()=>(s().data.scrap+=5e3,s().save(),"+5,000 Scrap."),diamonds:()=>(s().addDiamonds(1e4),"+10,000 Diamonds."),missionsDone:()=>{const n=s().missions();for(const o of mt.daily)n.daily[o.kind]=Math.max(n.daily[o.kind]??0,o.target);for(const o of mt.weekly)n.weekly[o.kind]=Math.max(n.weekly[o.kind]??0,o.target);return s().save(),"All missions done: claim them on the Missions screen."},missionsReset:()=>(s().data.missions=Yt(),s().save(),"Missions reset: all progress and claims cleared."),sets:()=>{const n=[];for(const o of V)if(o==="weapon")for(const[f,C]of ve)for(let J=0;J<3;J++)n.push(x("weapon",f,0,C));else for(const f of["common","rare","epic"])for(let C=0;C<3;C++)n.push(x(o,f,0));return R(n),`Added ${n.length} items: 3 identical Common, Rare and Epic items for every slot.`},weapons:()=>{const n=dt.map(o=>x("weapon",L[o].minRarity,0,o));return R(n),`Added ${n.length} weapons, each at its lowest rarity.`},skinsAll:()=>(s().setAllSkins(!0),"All skins unlocked: Equipment → 🎨 → SKINS."),skinsNone:()=>(s().setAllSkins(!1),"Only Default is owned again (and worn, if the worn skin was locked)."),chests:()=>{for(let n=0;n<3;n++)s().addChest(gt(s().topHouse()));return"Added 3 boss chests: open them with the 🎁 button."},...Object.fromEntries(K.map(n=>[`pity-${n.id}`,()=>(s().setPity(n.id,n.pity-1),`${n.name}: the next one you buy gives ${n.pityRarity==="mythic"?"a Mythic weapon or armour piece":`a ${n.pityRarity} item`} for sure.`)])),transitionUnlock:()=>(s().unlockTransition(),`${W.name} unlocked: its card is after House ${ut.length} on the home screen.`),...Object.fromEntries(Array.from({length:W.stages},(n,o)=>[`transition-${o+1}`,()=>{i.classList.add("hidden"),e.transitionStart=o+1;try{e.newRun(qt)}finally{e.transitionStart=1}return""}])),"cutscene-storm":()=>(i.classList.add("hidden"),e.playCutsceneTest("storm"),""),"cutscene-classic":()=>(i.classList.add("hidden"),e.playCutsceneTest("classic"),""),worldClearReplay:()=>(i.classList.add("hidden"),e.replayWorldClear(),""),worldBonusReset:()=>(s().resetWorldBonus(),s().data.transition.completed?"First-clear bonus reset. Reload and tap PLAY on the title screen to get it again (the popup), or clear stage 5 again.":"First-clear bonus reset. It comes with the first clear of the transition map."),"gfx-log":()=>Wt().join(`
`)||"The graphics log is empty.","gfx-lose":()=>{const n=e.renderer.getContext().getExtension("WEBGL_lose_context");return n?.loseContext(),setTimeout(()=>n?.restoreContext(),2e3),"Graphics taken away for 2 s."},"gfx-gone":()=>(e.renderer.getContext().getExtension("WEBGL_lose_context")?.loseContext(),"Graphics taken away for good: Tap to continue should show in about 4 s."),"pity-reset":()=>{for(const n of K)s().setPity(n.id,0);return"All shop pity counters are back to 0."},reset:()=>{if(!confirm("Delete the test save and start over? (The live game is not affected.)"))return"";try{localStorage.removeItem(vt)}catch{}return location.reload(),""}},v=document.createElement("div");v.id="test-zoom",v.className="hidden",v.innerHTML=`${ft}<div class="tm-drops"><b>📦 SUPPLY DROPS</b>
    <button data-drop="">📦 Drop crate now</button>
    <button data-drop="health">❤️ Health</button><button data-drop="power">🔥 Power</button><button data-drop="shield">🛡️ Shield</button></div>
    <div class="tm-drops"><b>✧ COSMIC SKIN FORM</b><button data-form="1">Base</button><button data-form="5">Lv 5</button><button data-form="10">Lv 10</button><button data-form="15">Lv 15</button></div>`,v.querySelectorAll("[data-drop]").forEach(n=>n.addEventListener("click",()=>{if(e.state!=="playing")return;const o=n.dataset.drop||void 0;e.supply.crate=null,e.supply.drop(e.player.x,e.player.z,e.obstacles,o,!0)})),v.querySelectorAll("[data-form]").forEach(n=>n.addEventListener("click",()=>{const o=Number(n.dataset.form),f=e.player.model.wholeBody;o===1?f?.setRunLevel?.(1,!0):f?.setRunLevel?.(o)})),m.appendChild(v),ee(e,i,v,s),he(e,v);const q=n=>{n=Math.min(xt,Math.max(wt,Math.round(n*100)/100)),e.rig.zoom=n,Kt(e.scene,n);const o=Math.round((n*n-1)*100),f=`×${n.toFixed(2)} · ${o>=0?"+":""}${o}% ground vs the old view`;for(const C of document.querySelectorAll(".tm-zoom input"))C.value=String(n);for(const C of document.querySelectorAll(".tm-zoom-val"))C.textContent=f;try{localStorage.setItem(yt,String(n))}catch{}};let F=NaN;try{F=parseFloat(localStorage.getItem(yt)??"")}catch{}q(Number.isFinite(F)?F:B);for(const n of[i,v])n.querySelector(".tm-zoom input").addEventListener("input",o=>q(parseFloat(o.target.value))),n.querySelector('[data-zoom="default"]').addEventListener("click",()=>q(B));const Et=()=>{if(e.state!=="home"){v.classList.toggle("hidden");return}h.textContent="",i.classList.remove("hidden")};S.addEventListener("click",Et),i.addEventListener("click",n=>{const o=n.target;o===i&&i.classList.add("hidden");const f=o.closest("[data-act]")?.dataset.act;if(f){if(f==="close"){i.classList.add("hidden");return}h.textContent=kt[f]?.()??"",e.audio?.click?.(),e.refreshLook?.(),e.state==="home"&&e.menus.show(e.menus.current??"home")}});const X=()=>{S.style.opacity=e.state==="home"?"1":"0.55",e.state==="home"&&!v.classList.contains("hidden")&&v.classList.add("hidden"),requestAnimationFrame(X)};X()}export{ke as installTestMenu};

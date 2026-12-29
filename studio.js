const popular = [31, 9, 21, 53, 58, 44, 36, 26];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function stored(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
function keep(key, v) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}
function remember(i) {
  keep(
    "jlRecent",
    [i, ...stored("jlRecent").filter((x) => x !== i)].slice(0, 8),
  );
}
function shelf(title, ids, dest) {
  return `<section class="pad shelf"><div class="row"><h2>${title}</h2>${dest ? `<a class="under" href="#${dest}">View all ⟶</a>` : ""}</div>${grid(ids)}</section>`;
}
function homeSections() {
  const recent = stored("jlRecent").filter((x) => products[x]);
  return `<section class="pad shopcats"><h2>Shop by <i>category</i></h2><div>${categories.map((n, i) => `<a href="#category/${i}">${img([0, 5, 9, 14, "belt", "sku50-2", "mc-navy-fit"][i])}<span>${n}</span></a>`).join("")}</div></section>
 <section id="weekly"><div class="stage"><div class="stageTop"><h2>Outfit of the <i>Week</i></h2><div>${weekly.map((_, k) => `<button data-week="${k}">0${k + 1}</button>`).join("")}</div></div>
 <div class="slides">${weekly.map(outfitPanel).join("")}</div></div></section>
 ${occasions()}
 <section class="editorial"><div><label>The linen edit</label><h2>Light on <i>layers.</i></h2><a href="#item/0" class="under">Explore the shirt</a></div></section>
 ${shelf("Trending <i>now</i>", popular.slice(0, 4), "trending")}
 <a href="#category/2" class="ribbon">${img("banner2", "Shop denim")}</a>
 ${shelf("The denim <i>collection</i>", [8, 38, 10, 41], "category/2")}
 <a href="#category/3" class="ribbon">${img("banner3", "Shop formalwear")}</a>
 ${shelf("The formal <i>edit</i>", [12, 13, 14, 46], "category/3")}
 ${shelf("Finishing <i>touches</i>", [16, 17, 18, 53], "category/4")}
 ${recent.length ? shelf("Recently <i>viewed</i>", recent) : ""}
 <section class="inside"><div><label>Patamata · Vijayawada</label><h2>Inside <i>Just Lookin</i></h2><p>See the collection up close and try your favourites in store.</p><button class="under" data-act="walk">▷ Watch the walk from the main road</button></div><video controls muted playsinline preload="none" poster="assets/store.jpg" src="assets/inside.mp4"></video></section>
 ${visit()}`;
}
function sizeOptions(p, current) {
  return p.sizes
    .map((s) => `<option ${s === current ? "selected" : ""}>${s}</option>`)
    .join("");
}
function outfitPanel([name, ids, points], k) {
  return `<section class="outfit" data-panel="${k}" ${k ? "inert" : ""}><div class="model">${img("week" + k, name)}${points.map(([x, y], j) => `<button style="left:${x}%;top:${y}%" aria-label="View ${products[ids[j]].name}" data-preview="${ids[j]}">+</button>`).join("")}</div>
 <div class="bill"><label>Look 0${k + 1} / 04</label><h3>${name}</h3>
 ${ids
   .map((i) => {
     let p = products[i];
     return `<div class="line"><input type="checkbox" checked value="${i}" aria-label="Include ${p.name}"><a href="#item/${i}">${img("sku" + i + "-4")}${p.name}</a><select aria-label="Size for ${p.name}">${sizeOptions(p, p.sizes[1])}</select><span>${money(p.price)}</span></div>`;
   })
   .join("")}
 <div class="row sum">Selected total <output></output></div>
 <button class="primary wide" data-out="buy">Add look to bag</button><button class="under" data-out="ask">Ask on WhatsApp</button></div></section>`;
}
function selection(panel) {
  const items = [...panel.querySelectorAll("input:checked")].map((e) => ({
    i: +e.value,
    size: e.closest(".line").querySelector("select").value,
  }));
  panel.querySelector("output").textContent = money(
    items.reduce((s, x) => s + products[x.i].price, 0),
  );
  panel
    .querySelectorAll("[data-out]")
    .forEach((b) => (b.disabled = !items.length));
  return items;
}
let weekIndex = -1,
  prevTop = 0,
  framePending = false;
function showWeek(k) {
  if (weekIndex === k) return;
  weekIndex = k;
  $$("[data-panel]").forEach((el, i) => {
    el.inert = i !== k;
    el.classList.toggle("current", i === k);
  });
  $$("[data-week]").forEach((el, i) =>
    el.setAttribute("aria-pressed", i === k),
  );
}
function scrollWeek(k) {
  const w = $("#weekly"),
    d = w.offsetHeight - $(".stage").offsetHeight;
  k = (k + 4) % 4;
  if (d > 5)
    window.scrollTo({
      top: scrollY + w.getBoundingClientRect().top + (d * k) / 3,
      behavior: "smooth",
    });
  else showWeek(k);
}
function scrollFrame() {
  framePending = false;
  if (dialog.open) return;
  if (Math.abs(scrollY - prevTop) > 8 || scrollY < 5) {
    document.body.classList.toggle(
      "down",
      scrollY > 90 &&
        scrollY > prevTop &&
        scrollY + innerHeight < document.documentElement.scrollHeight - 8,
    );
    prevTop = scrollY;
  }
  const w = $("#weekly");
  if (w) {
    let d = w.offsetHeight - $(".stage").offsetHeight;
    if (d > 5)
      showWeek(
        Math.min(
          3,
          Math.max(0, Math.round((-3 * w.getBoundingClientRect().top) / d)),
        ),
      );
    if (!reduced.matches) {
      const e = $(".editorial");
      e.style.backgroundPosition =
        "50% " +
        (50 +
          Math.max(
            -20,
            Math.min(
              20,
              (e.getBoundingClientRect().top / innerHeight - 0.3) * 25,
            ),
          )) +
        "%";
    }
  }
}
function requestFrame() {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(scrollFrame);
  }
}
window.addEventListener("scroll", requestFrame, { passive: true });
window.addEventListener("resize", requestFrame);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      }
    }),
  { rootMargin: "0px 0px 8% 0px" },
);
function setupPage() {
  prevTop = 0;
  document.body.classList.remove("down");
  observer.disconnect();
  main.getAnimations().forEach((a) => a.cancel());
  if (!reduced.matches)
    main.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 290 });
  Object.assign(icons, {
    home: "M2 11 12 2 22 11 M5 9V22H19V9 M10 22V15H14V22",
    collection: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    bag: "M4 7H20L22 22H2Z M8 9V6a4 4 0 0 1 8 0v3",
  });
  $("#dock").innerHTML =
    `<a href="#home">${icon("home")}Home</a><a href="#search">${icon("search")}Search</a><button data-act="menu">${icon("collection")}Collections</button><a href="#wishlist">${icon("heart")}Wishlist</a><button data-openbag>${icon("bag")}Bag<small id="bagCount"></small></button>`;
  $("#dock").children[
    !page || page === "home"
      ? 0
      : page === "search"
        ? 1
        : page === "wishlist"
          ? 3
          : 2
  ].classList.add("active");
  sync();
  if (!reduced.matches)
    $$(
      "main .grid article, .shopcats a, .occasions a, main .shelf h2, .inside, .ribbon, .visit",
    ).forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--delay", (i % 4) * 55 + "ms");
      observer.observe(el);
    });
  if ($("#weekly")) {
    weekIndex = -1;
    showWeek(0);
    $$(".outfit").forEach(selection);
    let x, y;
    const stage = $(".slides");
    stage.ontouchstart = (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    };
    stage.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (
        Math.abs(dx) > 50 &&
        Math.abs(dx) > Math.abs(y - e.changedTouches[0].clientY)
      )
        scrollWeek(weekIndex + (dx > 0 ? -1 : 1));
    };
  }
}
function quickView(i) {
  const p = products[i];
  modal(
    `<div class="peek">${img(p.key?p.images[0]:"sku" + i + "-0", p.name)}<h2>${p.name}</h2><p>${p.colour} · ${money(p.price)}</p><label>Choose size to add</label><div class="options">${p.sizes.map((n) => `<button data-add="${i}" data-fit="${n}">${n}</button>`).join("")}</div><a class="under" href="#item/${i}">View all photos & details</a></div>`,
  );
}
function showBag() {
  const groups = new Map();
  bag.forEach(({ i, size }, index) => {
    let key = i + "-" + size;
    if (!groups.has(key)) groups.set(key, { i, size, index, qty: 0 });
    groups.get(key).qty++;
  });
  modal(
    `<h2>Your <i>bag</i></h2>${
      bag.length
        ? [...groups.values()]
            .map(({ i, size, index, qty }) => {
              const p = products[i];
              return `<div class="bagrow"><a href="#item/${i}">${img(p.key?p.images[0]:"sku" + i + "-0", p.name)}</a><div>${p.name}${p.key?" · "+p.colour:""} · ${money(p.price * qty)}<div><select data-resize="${index}" aria-label="Size for ${p.name}">${sizeOptions(p, size)}</select><button data-remove="${index}" aria-label="Decrease">−</button>${qty}<button data-more="${index}" aria-label="Increase">+</button></div><button data-later="${index}">Move to wishlist</button> <button data-delete="${index}">Remove</button></div></div>`;
            })
            .join("") +
          `<p class="row">Subtotal <strong>${money(bag.reduce((s, x) => s + products[x.i].price, 0))}</strong></p><button class="primary wide" data-act="bagask">Enquire on WhatsApp</button>`
        : "<p>Your bag is empty.</p>"
    }<button class="under" data-act="close">Continue browsing</button>`,
    "bagdrawer",
  );
}
function searchSuggestions() {
  const bar = $(".searchbar");
  bar.insertAdjacentHTML("afterend", '<div id="suggestions"></div>');
  const box = $("#suggestions");
  for (const term of [
    ...new Set([...stored("jlSearch"), "Linen", "Jeans", "Footwear", "Blazer"]),
  ].slice(0, 7)) {
    const b = document.createElement("button");
    b.textContent = term;
    b.onclick = () => {
      $("#query").value = term;
      $("#query").dispatchEvent(new Event("input"));
    };
    box.append(b);
  }
  $("#query").onchange = (e) => {
    const v = e.target.value.trim().slice(0, 50);
    if (v)
      keep(
        "jlSearch",
        [v, ...stored("jlSearch").filter((x) => x !== v)].slice(0, 4),
      );
  };
}
function zoomView(j) {
  const p = products[id];
  j = (j + p.images.length) % p.images.length;
  modal(
    `${img(p.images[j], p.name)}<div class="zoomControls"><button data-turn="${j - 1}" aria-label="Previous image">‹</button>${j + 1} / ${p.images.length}<button data-turn="${j + 1}" aria-label="Next image">›</button></div>`,
    "lightbox",
  );
}
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.closest(".outfit")) selection(el.closest(".outfit"));
  if (el.dataset.resize !== undefined) {
    const { i, size } = bag[+el.dataset.resize];
    bag.forEach((x) => {
      if (x.i === i && x.size === size) x.size = el.value;
    });
    saveBag();
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.preview !== undefined) quickView(+d.preview);
  if (d.openbag !== undefined) showBag();
  if (d.week !== undefined) scrollWeek(+d.week);
  if (d.turn !== undefined) zoomView(+d.turn);
  if (d.out) {
    const items = selection(b.closest(".outfit"));
    if (d.out === "ask")
      enquire(
        items.map((x) => x.i),
        items,
      );
    else {
      bag.push(...items);
      saveBag();
    }
  }
  if (d.more !== undefined) {
    bag.push({ ...bag[+d.more] });
    saveBag();
  }
  if (d.later !== undefined || d.delete !== undefined) {
    const { i, size } = bag[+(d.later ?? d.delete)];
    bag = bag.filter((x) => x.i !== i || x.size !== size);
    if (d.later !== undefined && !saved.includes(i)) {
      saved.push(i);
      keep("jlSaved", saved);
      if (page === "wishlist") main.innerHTML = wishlist();
    }
    saveBag();
  }
});

window.onhashchange = render;
header();
render();

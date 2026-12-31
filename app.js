const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const dialog = $("dialog"),
  main = $("main"),
  money = (n) => "₹" + n.toLocaleString("en-IN");
const img = (n, alt = "") => `<img src="assets/${n}.jpg" alt="${alt}">`;
const icons = {
  heart: "M12 21 3 12C-4 4 7-1 12 6 17-1 28 4 21 12Z",
  search: "M17 17 22 22M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0",
  menu: "M2 5h20M2 12h20M2 19h20",
  close: "M4 4l16 16M20 4 4 20",
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
let bag = [],
  saved = [],
  timer,
  toastTimer,
  slide = 0,
  paused = false,
  filters = {},
  query = "",
  sort = "",
  tab = "",
  selectedSize = "",
  gallery = 0;
try {
  bag = JSON.parse(localStorage.jlBag || "[]");
  saved = JSON.parse(localStorage.jlSaved || "[]").filter((i) => products[i]);
} catch {}
const cats = categories
  .map((n, i) => `<a href="#category/${i}">${n}</a>`)
  .join("");
function header() {
  $("header").innerHTML =
    `<button class="mobile" data-act="menu" aria-label="Menu">${icon("menu")}</button>
 <a href="#home" class="brand">${img("logo", "Just Lookin")}</a>
 <nav><a href="#new">New In</a><div class="drop"><button data-act="clothes">Clothing</button><div>${cats}</div></div><a href="#category/4">Accessories</a><a href="#looks">Looks</a><a href="#visit">Visit Us</a></nav>
 <aside><button class="desktopBag" data-act="bag">Bag</button><a href="#search" aria-label="Search">${icon("search")}</a><a href="#wishlist" aria-label="Wishlist">${icon("heart")}<small id="count"></small></a></aside>`;
  $("footer").innerHTML =
    `<a href="#home">Just Lookin.</a><a href="#looks">Looks</a><a href="#visit">Visit us</a><a href="#wishlist">Wishlist</a><button data-act="bag">Bag</button><small>Vijayawada · Design preview · Sample catalogue & prices</small>`;
}
function sync() {
  document
    .querySelectorAll("[data-act=bag]")
    .forEach((b) => (b.textContent = "Bag (" + bag.length + ")"));
  if ($("#bagCount")) $("#bagCount").textContent = bag.length || "";
  $("#count").textContent = saved.length || "";
  $$("[data-save]").forEach((b) =>
    b.setAttribute("aria-pressed", saved.includes(+b.dataset.save)),
  );
}
function toast(s) {
  $("#toast").textContent = s;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("#toast").textContent = ""), 2300);
}
function modal(body, cls = "") {
  dialog.className = cls;
  dialog.innerHTML =
    `<button aria-label="Close" class="close" data-act="close">${icon("close")}</button>` +
    body;
  if (!dialog.open) dialog.showModal();
}
function heart(i, label = "") {
  return `<button class="save ${label ? "wide outline" : ""}" aria-label="Toggle favourite for ${products[i].name}" data-save="${i}">${icon("heart")}${label}</button>`;
}
function card(p) {
  const { id, name, colour, price, images } = p;
  return `<article><a href="#item/${id}"><div class="photo p${id}${p.denim||p.jq||p.lac||p.linen||p.solid?" solidCard":p.trouser?" trousersCard":""}"><img loading="lazy" src="assets/${id === 0 ? 0 : id === 16 ? 16 : images[0]}.jpg" alt="${name}"><img loading="lazy" class="alternate" src="assets/${p.key?images[1]:"sku"+id+"-2"}.jpg" alt=""></div><div class="caption"><span>${name}</span><small>${colour}</small>${money(price)}</div></a>${heart(id)}<div class="buys"><button data-preview="${id}">Quick view</button><button data-quick="${id}">+ Add</button></div></article>`;
}
const grid = (ids) =>
  `<div class="grid">${ids.map((i) => card(products[i])).join("")}</div>`;
const arrivals = [
  denim[4].id, jacquard[0].id, lacoste[0].id, linens[0].id, solids[0].id, trousers[0].id, zipPolos[0].id, stripedPolos[0].id, prints[0].id, checks[0].id, shades[0].id,
  1, 22, 6, 15, 24, 37, 48, 59, 25, 35, 45, 52, 0, 3, 9, 14, 18, 8, 21,
];
function home() {
  return `<section class="hero" aria-label="The Art of Ease" aria-roledescription="carousel"><div class="track">${[0, 1, 2, 0].map((i, j) => `<div class="frame"><picture><source media="(max-width: 700px)" srcset="assets/phone${i}.jpg">${img("hero" + i, j === 3 ? "" : "Vijayawada, Vol. 01 — The Art of Ease. " + ["Ivory linen", "Navy polo", "Burgundy overshirt"][i])}</picture></div>`).join("")}</div>
 <a class="shop" href="#new" aria-label="Shop new arrivals"></a><a class="explore" href="#looks" aria-label="Explore looks"></a>
 <div class="controls"><button data-act="prev" aria-label="Previous slide">‹</button><button data-act="pause" aria-label="Pause slideshow">Ⅱ</button><button data-act="next" aria-label="Next slide">›</button></div></section>
 <section class="pad"><div class="row"><h1>The <i>latest</i> arrivals</h1><a class="under" href="#new">View all ⟶</a></div>${grid(arrivals.slice(0, 8))}</section>${homeSections()}`;
}
function start() {
  const hero = $(".hero");
  slide = 0;
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x, y;
  hero.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true },
  );
  hero.addEventListener("touchend", (e) => {
    let dx = e.changedTouches[0].clientX - x;
    if (
      Math.abs(dx) > 45 &&
      Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y)
    )
      move(dx < 0 ? 1 : -1);
  });
  hero.onkeydown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft")
      move(e.key === "ArrowRight" ? 1 : -1);
  };
  schedule();
}
function schedule() {
  clearInterval(timer);
  const b = $("[data-act=pause]");
  if (!b) return;
  b.textContent = paused ? "▷" : "Ⅱ";
  b.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
  if (!paused)
    timer = setInterval(() => {
      if (
        !document.hidden &&
        !dialog.open &&
        !$(".hero:focus-within a:focus-visible")
      )
        move(1);
    }, 4000);
}
function move(dir) {
  const t = $(".track");
  if (!t || t.dataset.busy) return;
  t.dataset.busy = "1";
  const set = (n) => (t.style.transform = "translateX(" + -100 * n + "%)");
  if (dir < 0 && slide === 0) {
    t.style.transition = "none";
    set(3);
    void t.offsetWidth;
    slide = 3;
  }
  slide += dir;
  t.style.transition = "";
  set(slide);
  setTimeout(() => {
    if (!t.isConnected) return;
    if (slide === 3) {
      t.style.transition = "none";
      slide = 0;
      set(0);
    }
    delete t.dataset.busy;
  }, 720);
  schedule();
}
function occasions() {
  return `<section class="occasions"><h2>Dress for the <i>occasion</i></h2><div>${looks.map(([n], i) => `<a href="#look/${i}">${img(products[looks[i][1][0]].images[0])}<span>${n} ↗</span></a>`).join("")}</div></section>`;
}
function listing(page, id) {
  const search = page === "search",
    category = page === "category";
  const list =
    page === "look"
      ? looks[id][1].map((i) => products[i])
      : page === "trending"
        ? popular.map((i) => products[i])
        : category
          ? id === 3 ? formalEdit.map(i=>products[i]) : products.filter((p) => p.cat === id).sort((a,b)=>Number(!!b.denim)-Number(!!a.denim)||Number(!!b.jq)-Number(!!a.jq)||Number(!!b.lac)-Number(!!a.lac)||Number(!!b.linen)-Number(!!a.linen)||Number(!!b.solid)-Number(!!a.solid)||Number(!!b.prints)-Number(!!a.prints)||Number(!!b.checks)-Number(!!a.checks)||Number(!!b.key)-Number(!!a.key))
          : page === "new"
            ? [...denim.map(q=>q.id), ...jacquard.map(q=>q.id), ...lacoste.map(q=>q.id), ...linens.map(q=>q.id), ...solids.map(q=>q.id), ...trousers.map(q=>q.id), ...newPolos.map(q=>q.id), ...prints.map(q=>q.id), ...checks.map(q=>q.id), ...shades.map(q=>q.id), 23, ...arrivals.slice(11)].map(
                (i) => products[i],
              )
            : products;
  const opts = (key, values) =>
    `<label>${key}<select name="${key}"><option value="">All</option>${[...new Set(values)].map((s) => `<option ${filters[key] === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>`;
  main.innerHTML = `${page === "look" ? `<section class="occasionTitle"><label>Dress for the occasion</label><h1>${looks[id][0]} <i>collection</i></h1>${looks.map(([n], k) => `<a class="${k === id ? "active" : ""}" href="#look/${k}">${n}</a>`).join("")}</section>` : ""}${category && (id >= 5 || id === 3) ? `<h1 class="pad">${categories[id]}</h1>` : category ? `<div class="banner">${img("banner" + id, categories[id])}</div>` : ""}
 <section class="pad catalogue">${search ? `<label class="searchbar">${icon("search")}<input id="query" type="search" placeholder="Search the collection" aria-label="Search products"></label>` : ""}
 <div class="row tools">${category || page === "look" ? `<div class="tabs">${["All", ...new Set(list.map((p) => (category ? p.style : categories[p.cat])))].map((n) => `<button data-tab="${n}">${n}</button>`).join("")}</div>` : search ? '<span id="results"></span>' : page === "trending" ? "<h1>Trending <i>now</i></h1>" : "<h1>New <i>arrivals</i></h1>"}
 <button data-act="filter">Filter +</button><select id="sort" aria-label="Sort products"><option value="">Sort by: Newest</option><option value="asc">Price: Low to high</option><option value="desc">Price: High to low</option></select></div>
 <div class="listing ${search ? "searching" : ""}"><form id="filters"><div class="row"><b>Filters</b><button type="button" data-act="reset">Reset</button></div>
 ${category || page === "look" ? "" : opts("Category", categories)}${opts(
   "Size",
   list.flatMap((p) => p.sizes),
 )}${opts(
   "Colour",
   list.map((p) => p.colour),
 )}
 <label>Max price <output>₹8,000</output><input type="range" name="Price" min="399" max="8000" step="100" value="8000"></label><button class="primary wide">Apply filters</button></form><div id="matches"></div></div></section>`;
  const form = $("#filters");
  function update() {
    const hits = list.filter(
      (p) =>
        (!tab || (category ? p.style : categories[p.cat]) === tab) &&
        (!filters.Category || categories[p.cat] === filters.Category) &&
        (!filters.Size || p.sizes.includes(filters.Size)) &&
        (!filters.Colour || p.colour === filters.Colour) &&
        p.price <= +(filters.Price || 8000) &&
        query
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((word) =>
            [p.name, p.colour, p.style,p.code,p.denim?"denim jeans "+p.code.replace(/[^a-z0-9]/gi,""):p.trouser?"pants chinos":"",p.prints ? "Zara" : "", categories[p.cat]]
              .join(" ")
              .toLowerCase()
              .includes(word),
          ),
    );
    if (sort)
      hits.sort((a, b) => (a.price - b.price) * (sort === "asc" ? 1 : -1));
    if (search) $("#results").textContent = hits.length + " results";
    $$(".tabs button").forEach((b) =>
      b.classList.toggle("active", b.dataset.tab === (tab || "All")),
    );
    $("#matches").innerHTML = hits.length
      ? `<div class="grid">${page === "new" && !sort && !Object.values(filters).some(Boolean) ? '<a class="coast" href="#item/22"><img src="assets/coast.jpg" alt="Explore the Coast Edit"></a>' : ""}${hits.map(card).join("")}</div>`
      : "<p>No pieces found. Try another search or reset your filters.</p>";
    sync();
  }
  if (search) {
    searchSuggestions();
    $("#query").oninput = (e) => {
      query = e.target.value;
      $("#suggestions").hidden = !!query;
      update();
    };
    $("#query").focus();
  }
  $("#sort").onchange = (e) => {
    sort = e.target.value;
    update();
  };
  $$(".tabs button").forEach(
    (b) =>
      (b.onclick = () => {
        tab = b.dataset.tab === "All" ? "" : b.dataset.tab;
        update();
      }),
  );
  form.oninput = () =>
    (form.querySelector("output").textContent = money(+form.Price.value));
  form.onsubmit = (e) => {
    e.preventDefault();
    filters = Object.fromEntries(new FormData(form));
    form.classList.remove("open");
    update();
  };
  $("[data-act=reset]").onclick = () => {
    form.reset();
    filters = {};
    tab = "";
    form.oninput();
    update();
  };
  update();
}
function item(i) {
  const p = products[i],
    variants =
      i === 0 || i === 21
        ? [0, 21]
        : products.filter((x) => x.name === p.name).map((x) => x.id);
  const views = p.images, range = p.denim ? denim : p.jq ? jacquard : p.lac ? lacoste : p.linen ? linens : p.solid ? solids : p.trouser ? trousers : p.polo==="zip" ? zipPolos : p.polo ? stripedPolos : p.prints ? prints : p.checks ? checks : shades;
  const photos = views
    .map(
      (s, j) =>
        `<button class="zoom p${s}" data-photo="${s}" aria-label="Enlarge ${p.name} photo ${j + 1}">${img(s, p.name)}</button>`,
    )
    .join("");
  return `<div class="crumb"><a href="#home">Home</a> / <a href="#category/${p.cat}">${categories[p.cat]}</a> / ${p.name}</div>
 <div class="product split ${p.key?"sample":""}"><div class="gallery">${i === 0 ? '<div class="mobile gallery-actions"><a href="#category/0" aria-label="Back to shirts">←</a>' + heart(i) + "</div>" : ""}<div class="pics">${photos}</div>${p.images.length > 1 ? `<div class="dots">${p.images.map((src, j) => `<button aria-label="Photo ${j + 1}" data-dot="${j}">${img(src)}</button>`).join("")}</div>` : ""}</div>
 ${p.key?`<section><small class="ref">${categories[p.cat].toUpperCase()} &nbsp; / &nbsp; ${p.denim||p.jq||p.lac||p.linen||p.solid||p.trouser||p.polo?p.code:p.prints?"ZARA · M1179":p.checks?"U.S. POLO ASSN.":"ZARA · R1139"}</small><h1>${p.denim?p.code+" <i>Jeans</i>":p.jq?"Horizontal Striped <br><i>Jacquard Shirt</i>":p.lac?"Custom Fit <br><i>Check Shirt</i>":p.linen?"Contemporary Fit <br><i>"+p.style+" Shirt</i>":p.solid?"Super Slim Fit <br><i>Solid Shirt</i>":p.trouser?"Flat Front <i>Trousers</i>":p.polo==="zip"?"Quarter-Zip <i>Polo</i>":p.polo?"Striped Collar <i>Polo</i>":p.prints?"Super Slim Fit <br><i>Printed Shirt</i>":p.checks?"Tailored Fit <br><i>Check Shirt</i>":"Floral Embroidered <br><i>Shirt</i>"}</h1>
<div class="price">${money(p.price)}</div>
<div class="shadeName">${p.polo==="zip"?"Design":"Colour"} &nbsp;·&nbsp; <strong>${p.colour}</strong><button class="under" onclick="zoomView(${views.length-1})">Original colours</button></div>
<div class="swatches ${p.denim||p.jq||p.lac||p.linen||p.solid||p.trouser||p.polo||p.prints?"printed":p.checks?"plaid":""}" aria-label="Choose colour">${range.map(q=>`<a href="#item/${q.id}" aria-label="${q.denim||q.polo==="zip"?q.code+" · ":""}${q.colour}" title="${q.colour}" aria-current="${q.id===i}" style="${q.lac?'background:center/cover url(assets/lac-'+q.key+'-chip.jpg);':''}--chip:${q.hex};--stripe:${["ink","plum","onyx"].includes(q.key)?"#ffedcd99":"#40302866"}"></a>`).join("")}</div>
<label>${p.trouser?"Waist (inches)":"Size"}</label><div class="options">${p.sizes.map(n=>`<button data-size="${n}">${n}</button>`).join("")}</div>
<p class="copy">${p.description}${p.denim||p.jq||p.lac||p.linen||p.solid||p.trouser?"":p.polo?" Model images are AI-generated. Check the original photo for colour and logo details.":p.prints?" Button-down collar and long sleeves. See original photos for exact colours and print.":p.checks?"":" trace the front and sleeves. Finished with a pointed collar and buttoned cuffs."}</p>
<button class="primary wide" data-act="ask">Enquire on WhatsApp</button>
<button class="outline wide" data-quick="${i}">Add to bag</button>
<button class="under labelLink" onclick="zoomView(2)">${p.denim||p.jq||p.lac||p.linen||p.solid||p.trouser||p.polo||p.prints||p.checks?"View original product photo":"View original label &amp; stitching"}</button>
${heart(i,"Save to wishlist")}
<details><summary>Size &amp; fit</summary>${p.denim?"Available in 40, 42, 44 and 46.":p.trouser?"Waist sizes 30, 32, 34, 36 and 38 inches.":"Available in M, L, XL and XXL."} Ask the store for measurements.</details>
<details><summary>Visit the store</summary><a href="#visit">Near NTR Circle, Patamata, Vijayawada · Directions</a></details>
<p class="note">${p.denim?"AI model photos may vary in fit, wash, stitching and logos.":"AI model photos may vary in colour, pattern and embroidery."} See photos 3–${views.length} for the original garments.</p></section>`:` <section><h1>${p.name}</h1><div class="price">${money(p.price)}</div>
 <p>Colour · ${p.colour}</p><div class="options">${variants.map((j) => `<a href="#item/${j}" class="${i === j ? "selected" : ""}">${products[j].colour}</a>`).join("")}</div>
 <div class="row"><label>Size</label>${p.sizes.length > 1 ? '<button class="under" data-act="guide">Size guide</button>' : ""}</div>
 <div class="options">${p.sizes.map((n) => `<button data-size="${n}">${n}</button>`).join("")}</div>
 <button class="primary wide" data-act="ask">Enquire on WhatsApp</button><button class="outline wide" data-quick="${id}">Add to bag</button>${heart(i, "Save to wishlist")}
 <details><summary>Product details</summary>${p.style} · ${p.colour}. Ask our Patamata team for fabric, fit and care details.</details>
 <details><summary>Visit the store</summary><a href="#visit">Near NTR Circle, Patamata, Vijayawada · Directions</a></details></section>
`}</div>
${p.key?`<section class="more ${p.denim||p.jq||p.lac||p.linen||p.solid||p.trouser||p.polo||p.prints||p.checks?"checksMore":""}"><h2>You may also like <i>this</i></h2><div>${range.filter(q=>q.id!==i).map(q=>`<a href="#item/${q.id}"><div>${img(q.images[0],q.colour)}${img(q.images[1],"")}</div><span><b style="background:${q.hex}"></b>${q.denim||q.polo==="zip"?q.code+" · ":""}${q.colour}</span></a>`).join("")}</div></section>`:` <section class="pad"><h2>You may also like</h2>${grid(
   products
     .filter((x) => x.cat === p.cat && x.id !== i)
     .slice(0, 4)
     .map((x) => x.id),
 )}</section>`}`;
}
function wishlist() {
  return `<section class="pad"><h1><i>Wishlist</i> <sup>${saved.length}</sup></h1>${saved.length ? `<div class="wish">${grid(saved)}<section><h2>Your <i>selection</i></h2><p>${saved.length} saved · ${money(saved.reduce((v, i) => v + products[i].price, 0))}</p><p>Check availability with our Patamata store.</p><button class="primary wide" data-act="all">Ask about all on WhatsApp</button><a href="#new" class="under">Continue browsing</a></section></div>` : '<p>Tap a heart to save pieces here on this device.</p><a href="#new" class="primary">Explore new arrivals</a>'}</section>`;
}
function visit() {
  return `<div class="split visit">${img("store", "Just Lookin store concept")}<section><label>Vijayawada</label><h1>Visit <i>Just Lookin</i></h1><p>Near NTR Circle, Patamata<br>Vijayawada, Andhra Pradesh</p><a target="_blank" rel="noopener" href="${store.map}" class="primary">Get directions</a><p><a class="outline" href="tel:+${store.phone}">Call store</a> <button class="outline" data-act="contact">WhatsApp</button></p></section></div>
 <div class="route"><a target="_blank" rel="noopener" href="${store.map}">${img("map", "Find store on Google Maps")}</a><button data-act="walk">${img("route", "Play the walk from the main road")}</button></div>`;
}
function enquire(ids, items) {
  const lines = ids.map((i, index) => {
    let p = products[i],
      size = items ? items[index].size : selectedSize;
    if(p.code) return [p.name,p.colour,size && "Size "+size,p.denim||p.polo==="zip"?"":p.code,money(p.price)].filter(Boolean).join(" · ");
    return (
      p.name +
      " · " +
      p.colour +
      (size ? " · Size " + size : "") +
      " · JL-" +
      (101 + i)
    );
  });
  if (items?.length)
    lines.push(
      "Estimated total: " +
        money(items.reduce((s, x) => s + products[x.i].price, 0)),
    );
  const msg = lines.length
    ? "Hi Just Lookin! Could you confirm availability and prices for these pieces?\n" +
      lines.join("\n")
    : "Hi Just Lookin! Could you confirm your store timings and location?";
  const url =
    "https://wa.me/" + store.whatsapp + "?text=" + encodeURIComponent(msg);
  modal(
    `<h2>WhatsApp enquiry</h2><p style="white-space:pre-line">${msg}</p>${store.whatsapp ? "" : "<p>Choose the store contact in WhatsApp. The shop’s WhatsApp number is awaiting confirmation.</p>"}<a class="primary wide" href="${url}" target="_blank" rel="noopener">Open WhatsApp</a>`,
  );
}

let page, id;
function saveBag() {
  try {
    localStorage.jlBag = JSON.stringify(bag);
  } catch {}
  sync();
  showBag();
}
function addBag(i, size) {
  bag.push({ i, size });
  saveBag();
}
function render() {
  clearInterval(timer);
  dialog.close();
  $(".drop").classList.remove("open");
  [page, id] = location.hash.slice(1).split("/");
  id = Number(id);
  filters = {};
  sort = query = tab = selectedSize = "";
  gallery = 0;
  if (
    ["item", "look", "category"].includes(page) &&
    !{ item: products, look: looks, category: categories }[page][id]
  )
    page = "home";
  if (["new", "category", "search", "look", "trending"].includes(page))
    listing(page, id);
  else if (page === "item") {
    remember(id);
    main.innerHTML = item(id);
    if (!products[id].key && products[id].sizes.length === 1) selectedSize = products[id].sizes[0];
    const pics = $(".pics");
    const track = () => {
      $$("[data-dot]").forEach((b, j) =>
        b.classList.toggle(
          "active",
          j ===
            Math.round(pics.scrollLeft / Math.max(1, $(".zoom").offsetWidth)),
        ),
      );
    };
    pics.onscroll = track;
    track();
  } else if (page === "looks") main.innerHTML = occasions();
  else if (page === "wishlist") main.innerHTML = wishlist();
  else if (page === "visit") main.innerHTML = visit();
  else {
    main.innerHTML = home();
    start();
  }
  document.title =
    (main.querySelector("h1,h2")?.textContent ||
      categories[id] ||
      "Collection") + " | Just Lookin";
  sync();
  window.scrollTo(0, 0);
  setupPage();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (e.target === dialog && e.target.getBoundingClientRect().left > e.clientX)
    dialog.close();
  if (!e.target.closest(".drop")) $(".drop").classList.remove("open");
  if (!b) return;
  if (b.matches('a[href^="#"]')) dialog.close();
  const { act, save, size, photo, dot } = b.dataset;
  if (save !== undefined) {
    const i = +save,
      had = saved.includes(i);
    saved = had ? saved.filter((x) => x !== i) : [...saved, i];
    try {
      localStorage.jlSaved = JSON.stringify(saved);
    } catch {}
    if (page === "wishlist") main.innerHTML = wishlist();
    sync();
    toast(had ? "Removed from wishlist" : "Saved to wishlist");
  }
  if (size) {
    selectedSize = size;
    $$("[data-size]").forEach((el) =>
      el.classList.toggle("selected", el === b),
    );
  }
  if (dot !== undefined && +dot === $$(".zoom").length - 1 && innerWidth > 700)
    zoomView(+dot);
  else if (dot !== undefined)
    $(".pics").scrollTo({
      left:
        $(".pics").children[+dot].offsetLeft -
        $(".pics").children[0].offsetLeft,
      behavior: "smooth",
    });
  if (photo !== undefined) zoomView(products[id].images.indexOf(photo));
  if (b.dataset.quick !== undefined) {
    const i = +b.dataset.quick,
      p = products[i];
    if (page === "item" && id === i && selectedSize) addBag(i, selectedSize);
    else
      modal(
        `<h2>${p.name}</h2><p>Choose a size to add to your bag</p><div class="options">${p.sizes.map((n) => `<button data-add="${i}" data-fit="${n}">${n}</button>`).join("")}</div>`,
      );
  }
  if (b.dataset.add !== undefined) addBag(+b.dataset.add, b.dataset.fit);
  if (b.dataset.remove !== undefined) {
    bag.splice(+b.dataset.remove, 1);
    saveBag();
  }
  switch (act) {
    case "bag":
      showBag();
      break;
    case "bagask":
      enquire(
        bag.map((x) => x.i),
        bag,
      );
      break;
    case "close":
      dialog.close();
      break;
    case "menu":
      modal(
        `<div class="menu"><a href="#new">New In</a>${cats}<a href="#looks">Looks</a><a href="#visit">Visit Us</a><button data-act="bag">Bag</button>${img("menu")}</div>`,
        "drawer",
      );
      break;
    case "clothes":
      $(".drop").classList.toggle("open");
      break;
    case "prev":
      move(-1);
      break;
    case "next":
      move(1);
      break;
    case "pause":
      paused = !paused;
      schedule();
      break;
    case "filter":
      $("#filters").classList.toggle("open");
      break;
    case "guide": {
      if (products[id].cat === 5) {
        modal(
          "<h2>Footwear</h2><p>Choose your usual UK / India shoe size, 7–11. Confirm the fit with the store.</p>",
        );
        break;
      }
      const waist = products[id].sizes[0] === "30";
      modal(
        `<h2>Size <i>guide</i></h2><p>${waist ? "Waist" : "Chest"} measurements in inches</p><table><tr>${products[id].sizes.map((n) => `<th>${n}</th>`).join("")}</tr><tr>${(waist ? [30, 32, 34, 36] : ["36–38", "38–40", "40–42", "42–44"]).map((n) => `<td>${n}</td>`).join("")}</tr></table><p>Measure around your ${waist ? "waist" : "chest at its widest point"}. Keep the tape level.</p><small>Sample sizing. Confirm the brand’s measurements with the store.</small>`,
      );
      break;
    }
    case "ask":
      if (!selectedSize) {
        toast("Select your size first");
        $("[data-size]").focus();
      } else enquire([id]);
      break;
    case "all":
      enquire(saved);
      break;
    case "contact":
      enquire([]);
      break;
    case "walk":
      modal(
        '<video src="assets/walk.mp4" controls autoplay muted playsinline></video>',
        "lightbox",
      );
      break;
  }
});
dialog.onclose = () => {
  if (!dialog.open) dialog.replaceChildren();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $(".drop").classList.remove("open");
});

// Confirm phone, WhatsApp and map destination with the shop before launch.
const store = {
  phone: "917093056048",
  whatsapp: "",
  map: "https://www.google.com/maps/search/?api=1&query=Just+Lookin+NTR+Circle+Patamata+Vijayawada",
};
const categories = [
  "Shirts",
  "T-Shirts",
  "Jeans",
  "Formals",
  "Accessories",
  "Footwear",
  "Trousers",
];
const products = [
  ["Ivory Linen Shirt", 1890, "Ivory", "Linen", "main", "detail", "shirt", 0],
  ["Camp Collar Shirt", 1890, "Merlot", "Casual", 1],
  ["Striped Oxford Shirt", 1890, "Blue", "Formal", 2],
  ["Utility Overshirt", 1890, "Olive", "Casual", 3],
  ["Oversized T-Shirt", 1790, "Charcoal", "Oversized", 4],
  ["Textured Polo", 2290, "Ecru", "Polos", 5],
  ["Regular T-Shirt", 1490, "Green", "Regular", 6],
  ["Rugby T-Shirt", 2490, "Navy", "Striped", 7],
  ["Straight Jeans", 3490, "Indigo", "Straight", 8],
  ["Relaxed Jeans", 3790, "Washed blue", "Relaxed", 9],
  ["Slim Jeans", 3490, "Charcoal", "Slim", 10],
  ["Straight Jeans", 3790, "Ecru", "Straight", 11],
  ["White Poplin Shirt", 2990, "White", "Shirts", 12],
  ["Charcoal Trousers", 3490, "Charcoal", "Trousers", 13],
  ["Navy Blazer", 7990, "Navy", "Blazers", 14],
  ["Office Shirt", 3290, "Pale blue", "Shirts", 15, "extra0"],
  ["Leather Belt", 990, "Espresso", "Belts", "belt", 16],
  ["Bifold Wallet", 1490, "Black", "Wallets", 17],
  ["Tortoiseshell Sunglasses", 1790, "Amber", "Sunglasses", 18],
  ["Braided Belt", 1290, "Black", "Belts", 19],
  ["Pleated Trousers", 2490, "Espresso", "Trousers", 20, "weekend"],
  ["Sage Linen Shirt", 1890, "Sage", "Linen", 21],
  ["Textured Knit Polo", 2990, "Ivory", "Polos", 22],
  ["Wide Pleated Trousers", 4490, "Navy", "Trousers", 23],
  ["Rust Linen Shirt", 1990, "Rust", "Linen"],
  ["Resort Print Shirt", 1790, "Navy", "Casual"],
  ["Satin Evening Shirt", 2190, "Black", "Party"],
  ["Corduroy Overshirt", 2390, "Sand", "Casual"],
  ["Chambray Shirt", 1690, "Sky blue", "Casual"],
  ["Microprint Shirt", 1890, "Burgundy", "Party"],
  ["Crew Neck Tee", 790, "White", "Regular"],
  ["Knit Polo", 1990, "Navy", "Polos"],
  ["Oversized T-Shirt", 1190, "Rust", "Oversized"],
  ["Classic Polo", 1590, "Black", "Polos"],
  ["Breton Tee", 1290, "Ivory", "Striped"],
  ["Washed Tee", 990, "Lilac", "Regular"],
  ["Straight Jeans", 3290, "Black", "Straight"],
  ["Baggy Jeans", 2990, "Stone grey", "Baggy"],
  ["Tapered Jeans", 2790, "Mid blue", "Tapered"],
  ["Carpenter Jeans", 3190, "Vintage blue", "Relaxed"],
  ["Relaxed Jeans", 3390, "Raw indigo", "Relaxed"],
  ["Wide Leg Jeans", 2990, "Light blue", "Wide"],
  ["Chinos", 2390, "Sand", "Trousers"],
  ["Suit Trousers", 2890, "Black", "Trousers"],
  ["Dinner Jacket", 6990, "Cream", "Blazers"],
  ["Velvet Blazer", 7490, "Burgundy", "Blazers"],
  ["Formal Shirt", 1990, "Light grey", "Shirts"],
  ["Tailored Waistcoat", 3490, "Midnight", "Waistcoats"],
  ["Low Top Sneakers", 2290, "White", "Sneakers"],
  ["Oxford Shoes", 3290, "Black", "Oxfords"],
  ["Suede Loafers", 2790, "Brown", "Loafers"],
  ["Chelsea Boots", 3990, "Black", "Boots"],
  ["Woven Belt", 1190, "Tan", "Belts"],
  ["Classic Watch", 2490, "Silver", "Watches"],
  ["Check Shirt", 1590, "Mustard", "Casual"],
  ["Cargo Pants", 2190, "Charcoal", "Cargos"],
  ["Cargo Pants", 2190, "Olive", "Cargos"],
  ["Embroidered Kurta", 2690, "Burgundy", "Festive"],
  ["Festive Kurta", 2490, "Ivory", "Festive"],
  ["Jacquard Kurta", 2890, "Navy", "Festive"],
].map(([name, price, colour, style, ...original], id) => {
  const cat =
    id < 20
      ? Math.floor(id / 4)
      : id < 24
        ? [3, 0, 1, 3][id - 20]
        : id < 48
          ? Math.floor((id - 24) / 6)
          : id < 52
            ? 5
            : id < 54
              ? 4
              : id === 54
                ? 0
                : id < 57
                  ? 2
                  : 3;
  const sizes =
    cat === 5
      ? ["7", "8", "9", "10", "11"]
      : cat === 2 || ["Trousers", "Belts"].includes(style)
        ? ["30", "32", "34", "36"]
        : cat === 4
          ? ["One size"]
          : ["S", "M", "L", "XL"];
  const images = [
    ...original,
    ...Array.from({ length: 5 }, (_, j) => `sku${id}-${j}`),
  ];
  return { id, name, price, colour, style, images, cat, sizes };
});
const formalEdit = [110,101,111,98,112,104,109,99,119,102,121,105,156,166,115,116];
const looks = [
  ["Campus", [90,99,145,98,84,104,151,101,95,105,67,100]],
  ["Work", [110,101,111,98,112,104,156,99,124,102,109,105]],
  ["Weekend", [60,98,124,102,90,99,62,104,65,105,130,103]],
  ["Celebrations", [165,104,63,98,61,102,119,101,76,105,140,99]]
];
const weekly = [
  ["Coastal Rust", [60,98], [[57,32],[55,62]], "Ivory trousers pick up the cream embroidery. Roll the cuffs twice and leave the shirt untucked."],
  ["The Nine to Five", [110,101], [[44,25],[45,59]], "Tuck the white shirt into light grey trousers. A slim black belt and matching shoes keep the lines clean."],
  ["Courtside Blue", [90,99], [[58,35],[48,58]], "Wear the zip just below the collar. White trainers echo the trim against midnight navy."],
  ["After Hours", [165,104], [[44,32],[55,62]], "Let the burgundy jacquard catch the light. Keep the trousers and loafers black."],
  ["Linen at Noon", [124,102], [[44,30],[54,62]], "Pair pearl beige linen with chocolate brown trousers. Leave the collar open and finish with suede loafers."]
];

const shades=[
 ["rust","Rust Brown","#803b22","label","51","Ivory flowers and copper-coloured vines"],
 ["sand","Sand Beige","#decaac","sandlabel","trio","Champagne flowers and tonal beige vines"],
 ["olive","Olive Green","#3e422b","sandlabel","trio","Ivory flowers and dark olive vines"],
 ["black","Black","#151417","folds","trio","Ivory flowers and black-on-black vines"],
 ["khaki","Khaki Brown","#635039","folds","pair","Cream flowers and tonal brown vines"],
 ["white","White","#fffefa","folds","pair","Pale gold flowers and white-on-white vines"]
].map(([key,colour,hex,label,full,description],k)=>{
 const id=products.length;
 const images=['rnew-'+key+'-look','rnew-'+key+'-fit','r1139-'+label,'r1139-'+full,'r1139-49'];
 return products[id]={id,key,colour,hex,images,description,cat:0,style:"Embroidered",code:"R1139",name:"Floral Embroidered Shirt",price:799,sizes:["M","L","XL","XXL"]};
});

const checks=[["ink", "Midnight Navy", "#252c40", "52 (1)", "Dusty rose lines cross a deep navy base. Try it with ecru denim and a dark brown belt."], ["sage", "Sage Green", "#b9c2a8", "53", "A pale green check with fine yellow lines. Roll the cuffs and pair it with charcoal trousers."], ["onyx", "Black & Gold", "#201f1d", "51", "Ivory and ochre lines stand out against black. Pair with straight blue jeans."], ["lemon", "Lemon", "#efebaf", "52", "Light blue lines soften the lemon check. Wear with dark indigo denim."], ["plum", "Deep Plum", "#402936", "52 (1)", "Subtle charcoal checks on plum. Pair with cream pleated trousers."], ["blue", "Sky Blue", "#93b3dd", "53", "A soft blue check with cream lines. Try white jeans and a tan belt."], ["peach", "Peach", "#e4b8a1", "53", "Muted peach with fine grey checks. Wear with navy trousers and a steel watch."], ["ivory", "Ivory & Black", "#ece3d3", "53", "Black and camel lines on ivory. Pair with black pleated trousers."], ["grey", "Pearl Grey", "#bcb7b1", "52", "Powder blue lines run through a light grey check. Try deep brown trousers."], ["honey", "Honey", "#deb879", "53", "Warm golden checks with pale blue lines. Style with white denim."]].map(([key,colour,hex,detail,description])=>{
 const id=products.length;
 const images=[key+'-look',key+'-shirt',detail,'53 (1)'].map(x=>'check-'+x);
 return products[id]={id,key,colour,hex,images,description,cat:0,style:'Checked',code:'USPA Checks',name:'Tailored Fit Check Shirt',price:499,sizes:['M','L','XL','XXL'],checks:true};
});

const prints = [
 ['black','Black Geometric','#151418',['collar','black','fabric','hanger','pair'],'Fine ivory sunbursts and diamonds on black.'],
 ['rose','Dusty Rose Palm','#b58a89',['trio','hangers'],'Layered palm leaves in ivory and mauve on dusty rose.'],
 ['olive','Olive Floral','#524f32',['warm','duo'],'Small outlined flowers trail across an olive green base.'],
 ['navy','Petrol Navy Floral','#10293b',['trio','hangers'],'Tonal blue flowers with pale centres on deep navy.'],
 ['ivory','Ivory Palm','#ebe6d2',['warm','duo'],'Fine olive and grey lines sketch palm leaves across ivory.'],
 ['brown','Espresso Geometric','#311c19',['all'],'A dark brown base with fine geometric stripes and sunbursts.'],
 ['white','White Floral','#eef0ef',['trio','pair','hangers','care'],'Powder blue flowers with dark centres on white.'],
 ['butter','Butter Beige Floral','#e2c394',['warm'],'Delicate brown flower outlines on warm butter beige.']
].map(([key,colour,hex,photos,description])=>{
 const id=products.length;
 const images=[key+'-look',key+'-shirt',key+'-detail',...new Set([...photos,'all'])].map(x=>'m1179-'+x);
 return products[id]={id,key,colour,hex,images,description,cat:0,style:'Printed',code:'M1179',name:'Super Slim Fit Printed Shirt',price:599,sizes:['M','L','XL','XXL'],prints:true};
});

function poloRange(group, variants) {
  const zip = group === 'zip';
  return variants.map(([key, colour, hex, graphic]) => {
    const id = products.length;
    const code = graphic || 'Tommy Hilfiger';
    const name = zip ? graphic + ' Quarter-Zip Polo' : 'Striped Collar Polo';
    const images = [key+'-look', key+'-shirt', group].map(x=>'polo-'+x);
    const description = zip
      ? 'Fine horizontal ribs, a short zip and a '+(key==='snow'?'black':'white')+' collar. The '+graphic+' lettering sits across the chest.'
      : 'A black collar with red and white stripes, a short button placket and long sleeves.';
    return products[id] = {id,key,colour,hex,images,description,cat:1,style:zip?'Quarter-Zip':'Polos',
      code,name,price:350,sizes:['M','L','XL','XXL'],polo:group};
  });
}
const stripedPolos = poloRange('stripe', [
  ['red','Scarlet Red','#e60018'],
  ['black','Black','#111014'],
  ['cream','Champagne Beige','#efd2b0'],
  ['rust','Brick Brown','#8d3c35'],
  ['white','White','#fafafa'],
  ['yellow','Sunflower Yellow','#ffca05']
]);
const zipPolos = poloRange('zip', [
  ['blue','Powder Blue','#95afc5','Burberry'],
  ['coffee','Chocolate Brown','#493022','Essentials'],
  ['crimson','Crimson Red','#ab001d','Tommy Jeans'],
  ['grey','Silver Grey','#bababe','Adidas'],
  ['jet','Black','#121113','Polo'],
  ['sand','Camel','#d6ad6f','Porsche'],
  ['snow','White','#fffafa','Jordan'],
  ['khaki','Olive Khaki','#b8a364','Polo Sport']
]);
const newPolos = zipPolos.flatMap((top,i)=>stripedPolos[i]?[top,stripedPolos[i]]:[top]);

const trousers = [
 ['cream','Ivory Cream','#eee2ce','warm'],
 ['navy','Midnight Navy','#10162c','cool'],
 ['olive','Dark Olive','#35362a','warm'],
 ['grey','Light Grey','#c9cbcb','mono'],
 ['brown','Chocolate Brown','#39241f','range'],
 ['white','White','#fffefd','cool'],
 ['black','Black','#101014','mono'],
 ['beige','Sand Beige','#d9bea5','range']
].map(([key,colour,hex,detail])=>{
 const id=products.length;
 const images=[...new Set([key+'-look',key+'-fit',key+'-detail',detail,'range'])].map(x=>'mc-'+x);
 return products[id]={id,key,colour,hex,images,cat:6,style:'Flat Front',code:'MANCAVE',name:'Flat Front Trousers',
 price:699,sizes:['30','32','34','36','38'],trouser:true,
 description:'Flat front with slanted side pockets, belt loops and a single waist button. Model photos are AI-generated. See the original for colour and label details.'};
});

const solids = [
 ["purple", "Deep Violet", "#352743", []],
 ["cream", "Vanilla Cream", "#f7f3cf", ["duo"]],
 ["olive", "Olive Green", "#43593e", ["trio"]],
 ["ice", "Ice Grey", "#cfdcde", []],
 ["white", "White", "#fafafa", ["fold", "pair"]],
 ["navy", "Midnight Navy", "#12203b", ["navy-fold", "fold"]],
 ["blue", "Dusty Blue", "#88acbf", []],
 ["rose", "Rose Red", "#ab4057", ["trio"]],
 ["emerald", "Bottle Green", "#073e36", ["dark"]],
 ["stone", "Stone Beige", "#ccc8b9", []],
 ["plum", "Dark Aubergine", "#2e1729", []],
 ["khaki", "Tobacco Khaki", "#735730", []],
 ["yellow", "Butter Yellow", "#ecc874", []],
 ["wine", "Burgundy", "#55152c", ["duo", "navy-fold"]],
 ["sage", "Sage Green", "#769486", []],
 ["black", "Black", "#161617", ["trio", "dark"]],
 ["copper", "Copper Brown", "#ac5724", ["full", "collar", "cuffs", "pair"]]
].map(([key,colour,hex,extra])=>{
 const id=products.length;
 const images=[key+'-look',key+'-fit',key+'-detail',...extra,'range'].map(x=>'m1166-'+x);
 return products[id]={id,key,colour,hex,images,cat:0,style:'Solid',code:'ZARA M1166',name:'Super Slim Fit Solid Shirt',
 price:599,sizes:['M','L','XL','XXL'],solid:true,
 description:'Pointed collar, matching buttons and long sleeves with adjustable cuffs. Model photos are AI-generated. Check the original photos for colour and label details.'};
});

const linens = [
 ["white", "White", "#f9faff", 2],
 ["pearl", "Pearl Beige", "#e8e1da", 2],
 ["taupe", "Taupe", "#82776b", 2],
 ["olive", "Olive Green", "#727946", 2],
 ["silver", "Silver Grey", "#cdd2d5", 2],
 ["chestnut", "Chestnut Brown", "#673f30", 2],
 ["lemon", "Lemon Yellow", "#eee6ab", 2],
 ["aqua", "Aqua Blue", "#9bdee4", 2],
 ["mint", "Mint Green", "#78d1b8", 1],
 ["sand", "Sand Embroidery", "#e2d6bc", 1],
 ["mocha", "Mocha Brown", "#584337", 1],
 ["black", "Black", "#101014", 1],
 ["indigo", "Indigo Blue", "#1c3065", 1],
 ["stripe", "Oat Stripe", "#ada994", 1],
 ["pink", "Blush Pink", "#efcce2", 1],
 ["flax", "Natural Flax", "#c9bfa9", 1],
 ["moss", "Khaki Green", "#999369", 0],
 ["wine", "Deep Wine", "#48202d", 0],
 ["cream", "Light Cream", "#e1dec7", 0],
 ["sky", "Sky Blue", "#b4d3ef", 0],
 ["navy", "Midnight Navy", "#0c142c", 0],
 ["espresso", "Espresso", "#2b201d", 0]
].map(([key,colour,hex,group])=>{
 const id=products.length;
 const images=[key+'-look',key+'-fit',key+'-detail','group'+group,'range'].map(x=>'linen-'+x);
 const style='Linen';
 return products[id]={id,key,colour,hex,images,cat:0,style,code:'Linen Club Studio',name:'Contemporary Fit '+style+' Shirt',
 price:799,sizes:['M','L','XL','XXL'],linen:true,
 description:(key==='stripe'?'Narrow oat and ivory stripes. ':key==='sand'?'A delicate sprig at the collar. ':'')+'Pointed collar and a textured weave. Model photos are AI-generated. See original photos for colour, logo and garment details.'};
});

const lacoste = [
 ["buffalo", "Red Buffalo", "#ae001c"],
 ["rose", "Navy Rose", "#303555"],
 ["blush", "Blush White", "#f6e6e5"],
 ["forest", "Forest Navy", "#102e32"],
 ["mono", "Black and White", "#77787d"],
 ["ivory", "Ivory Tartan", "#d4b6a2"],
 ["sky", "Sky Blue", "#81aecf"],
 ["ruby", "Crimson Tartan", "#93051e"],
 ["scarlet", "Scarlet Plaid", "#c91b38"],
 ["peach", "Peach Sand", "#efbfb3"],
 ["midnight", "Midnight Red", "#11182e"]
].map(([key,colour,hex])=>{
 const id=products.length;
 const images=[key+'-look',key+'-fit',key+'-detail','range'].map(x=>'lac-'+x);
 return products[id]={id,key,colour,hex,images,cat:0,style:'Checked',code:'Lacoste',name:'Custom Fit Check Shirt',
 price:599,sizes:['M','L','XL','XXL'],lac:true,
 description:'Pointed collar, white buttons and a crocodile emblem on the chest. Model photos are AI-generated. See the original for colour, check placement and logo details.'};
});

const jacquard = [
 ["ice", "Ice Blue", "#c5dff1"],
 ["coal", "Charcoal", "#242522"],
 ["ivory", "Warm Ivory", "#f5ebe1"],
 ["plum", "Dark Plum", "#391326"],
 ["lemon", "Butter Yellow", "#fff7cb"],
 ["black", "Jet Black", "#0e0c12"],
 ["pink", "Coral Pink", "#f7b2ae"],
 ["navy", "Midnight Navy", "#11152a"],
 ["grey", "Silver Grey", "#ccd0d3"],
 ["wine", "Burgundy", "#820d2d"],
 ["white", "White", "#fafaff"],
 ["teal", "Deep Teal", "#124158"]
].map(([key,colour,hex])=>{
 const id=products.length;
 const images=[key+'-look',key+'-fit',key+'-detail','range'].map(x=>'jq-'+x);
 return products[id]={id,key,colour,hex,images,cat:0,style:'Striped',code:'MANCAVE®',name:'Premium Horizontal Striped Jacquard Shirt',
 price:599,sizes:['M','L','XL','XXL'],jq:true,
 description:'Tonal horizontal bands alternate smooth and textured weaves. Button-down collar and a small moustache emblem on the chest pocket. Model photos are AI-generated. See the original for colour, stripe placement and logo details.'};
});

const denim = [
 [
  "gas",
  "GAS",
  "Ocean Blue",
  "#24528a",
  false,
  "Crossed pocket stitching and a red tab."
 ],
 [
  "diesel",
  "Diesel",
  "Jet Black",
  "#111113",
  false,
  "Deep black denim with a grey waistband patch."
 ],
 [
  "killer",
  "Killer",
  "Washed Indigo",
  "#1c334d",
  true,
  "Whiskered indigo with a red coin-pocket motif and a silver V at the back."
 ],
 [
  "wrangler",
  "Wrangler",
  "Faded Black",
  "#25252b",
  true,
  "Faded black thighs and a striped flag on the coin pocket."
 ],
 [
  "levis",
  "Levi’s",
  "Light Blue",
  "#7b9dbc",
  true,
  "Light wash with a red tab and curved back-pocket stitching."
 ],
 [
  "gstar",
  "G-Star RAW",
  "Charcoal Wash",
  "#373739",
  true,
  "Charcoal fade with a printed coin pocket and tonal back stitching."
 ],
 [
  "zara",
  "ZARA",
  "Classic Blue",
  "#245b93",
  true,
  "Blue wash with a straight seam across the back pocket."
 ],
 [
  "tommy",
  "Tommy Hilfiger",
  "Midnight Navy",
  "#10172c",
  false,
  "Dark navy denim with crossing contrast stitching and a small flag."
 ],
 [
  "mufti",
  "Mufti",
  "Smoky Grey",
  "#858488",
  false,
  "Grey wash with angular contrast stitching."
 ],
 [
  "superdry",
  "Superdry",
  "Vintage Navy",
  "#172b46",
  false,
  "Washed dark blue with a curved double seam."
 ],
 [
  "jack",
  "Jack & Jones",
  "Ice Grey",
  "#b0acab",
  false,
  "Pale grey fade with tonal stitching."
 ],
 [
  "uspa",
  "U.S. Polo Assn.",
  "Deep Blue",
  "#122b5c",
  false,
  "Deep blue denim with a tan patch and tonal pocket detail."
 ]
].map(([key,code,colour,hex,front,description])=>{
 const id=products.length, base='dnm-'+key;
 const images=[base+'-look',base+'-back',base+'-detail'];
 if(front) images.push(base+'-original');
 images.push('dnm-range');
 return products[id]={id,key,code,colour,hex,images,cat:2,style:'Denim',denim:true,
   name:code+' Jeans',price:950,sizes:['40','42','44','46'],description};
});

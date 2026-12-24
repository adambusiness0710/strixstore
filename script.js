const PRODUCTS = [
  {id:"set", name:"Ensemble baggy jogger + cropped hoodie", price:4500, img:"set-black", colors:{"أسود":"set-black","رمادي":"set-grey"}},
  {id:"hoodie", name:"Cropped hoodie unisex", price:2950, img:"hoodies", colors:{"أسود":"hoodies","رمادي":"hoodies","أبيض":"hoodies","أزرق داكن":"hoodies"}},
  {id:"jogger", name:"Super baggy jogger", price:2300, img:"joggers", colors:{"أسود":"jogger-black","رمادي":"jogger-grey"}}
];
const WILAYAS = "أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة".split(",");

const $ = s => document.querySelector(s);
const src = n => `images/${n}.webp`;
const modal = $("#modal"), form = $("#order"), status = $("#status");
let current;

WILAYAS.forEach((w, i) => $("#wilaya").add(new Option(`${i + 1} - ${w}`, w)));

const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("show")));

PRODUCTS.forEach(p => {
  const card = document.createElement("button");
  card.className = "card";
  card.innerHTML = `<figure><img src="${src(p.img)}" alt="${p.name}"></figure><h3 dir="auto">${p.name}</h3><strong>${p.price} دج</strong><span class="btn">اطلب الآن</span>`;
  card.onclick = () => open(p);
  $("#grid").append(card);
  seen.observe(card);
});

function total() {
  $("#price").textContent = `المجموع: ${current.price * (+form.qty.value || 1)} دج + التوصيل`;
}

function open(p) {
  current = p;
  form.reset();
  status.textContent = "";
  $("#name").textContent = p.name;
  $("#photo").src = src(p.img);
  $("#photo").alt = p.name;
  const box = $("#colors");
  box.querySelectorAll("label").forEach(l => l.remove());
  Object.keys(p.colors).forEach(c => {
    box.insertAdjacentHTML("beforeend", `<label><input type="radio" name="color" value="${c}" required>${c}</label>`);
    box.lastElementChild.onchange = () => $("#photo").src = src(p.colors[c]);
  });
  total();
  modal.showModal();
}

form.qty.oninput = total;
$(".close").onclick = () => modal.close();

form.onsubmit = async e => {
  e.preventDefault();
  if (!ORDER_URL) return status.textContent = "الطلب غير مفعل بعد: أضف رابط الـ Worker في config.js";
  const button = form.querySelector(".btn");
  button.disabled = true;
  status.textContent = "جاري الإرسال...";
  try {
    const res = await fetch(ORDER_URL, {
      method: "POST",
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), product: current.id })
    });
    if (!res.ok) throw new Error();
    form.reset();
    total();
    status.textContent = "تم استلام طلبك. سنتصل بك للتأكيد.";
  } catch {
    status.textContent = "لم يُرسل الطلب. تحقق من الإنترنت وحاول مرة أخرى.";
  }
  button.disabled = false;
};

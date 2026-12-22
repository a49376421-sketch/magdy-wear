let cart = [];
let prices = {'سويت شيرت شلال - 850ج':850,'ترينج أسود - 1350ج':1350,'سويت شيرت نضارة - 850ج':850,'طقم الصحراء - 1100ج':1100,'طقم ستريت - 950ج':950,'طقم بينك - 850ج':850,'لوك جديد - 1000ج':1000};

function selectSize(btn){
  let parent = btn.parentElement;
  parent.querySelectorAll('button').forEach(b=>b.classList.remove('sel'));
  btn.classList.add('sel');
}
function selectColor(el){
  let parent = el.parentElement;
  parent.querySelectorAll('.c').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
}
function addToCart(name, btn){
  let card = btn.closest('.card');
  let size = card.querySelector('.sizes .sel') ? card.querySelector('.sizes .sel').innerText : 'XL';
  let item = name + ' | مقاس: ' + size;
  cart.push(item);
  document.getElementById('cartCount').innerText = cart.length;
  alert('تمت الإضافة ✅\n' + item);
}
function openCart(){
  let box = document.getElementById('cartItems');
  if(cart.length===0){ box.innerHTML = '<p style="color:#888">السلة فاضية لسه 😍 اختار حاجة</p>'; }
  else { box.innerHTML = cart.map((c,i)=>'<div style="background:#000;padding:12px;border-radius:10px;margin-top:8px;display:flex;justify-content:space-between">'+c+' <button onclick="removeItem('+i+')" style="background:red;color:#fff;border:none;padding:5px 10px;border-radius:8px">حذف</button></div>').join(''); }
  let total = cart.reduce((s,c)=>{ let k = Object.keys(prices).find(k=>c.includes(k)); return s + (k?prices[k]:0); },0);
  document.getElementById('total').innerText = 'الإجمالي: ' + total + ' ج' + (total>=1500 ? ' - شحن مجاني 🔥' : ' - الشحن 60ج');
  document.getElementById('cartDrawer').style.display='flex';
}
function closeCart(){ document.getElementById('cartDrawer').style.display='none'; }
function removeItem(i){ cart.splice(i,1); document.getElementById('cartCount').innerText = cart.length; openCart(); }
function checkoutWhatsApp(){
  let name = document.getElementById('custName').value;
  let phone = document.getElementById('custPhone').value;
  let addr = document.getElementById('custAddress').value;
  if(!name || !phone || !addr){ alert('اكتب اسمك ورقمك وعنوانك الأول 🙏'); return; }
  if(cart.length===0){ alert('السلة فاضية'); return; }
  let msg = 'أهلا MAGDY 👑 عايز أطلب:\n- ' + cart.join('\n- ') + '\n\nالاسم: ' + name + '\nالموبايل: ' + phone + '\nالعنوان: ' + addr;
  window.open('https://wa.me/201030884702?text=' + encodeURIComponent(msg), '_blank');
}
function filterCat(cat, btn){
  document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.card').forEach(card=>{
    card.style.display = (cat==='all' || card.dataset.cat===cat) ? 'block' : 'none';
  });
}
function searchProducts(){
  let q = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.card').forEach(card=>{
    let name = card.dataset.name.toLowerCase();
    card.style.display = name.includes(q) ? 'block' : 'none';
  });
}
function goToShop(){ document.getElementById('shop').scrollIntoView({behavior:'smooth'}); }
function openImage(src){
  document.getElementById('modalImg').src = src;
  document.getElementById('imgModal').style.display='flex';
}
console.log('MAGDY WEAR 👑 Loaded');
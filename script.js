const pages = [...document.querySelectorAll('.page')];
const nav = document.getElementById('nav');
function showPage(id){
  pages.forEach(p=>p.classList.toggle('active',p.id===id));
  document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
  nav.classList.remove('show');
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
document.getElementById('menuToggle').addEventListener('click',()=>nav.classList.toggle('show'));

const reasons = [
  "You make ordinary days feel special.",
  "Your smile can fix my mood.",
  "I can be completely myself with you.",
  "You make me laugh even from far away.",
  "I love the little things you do.",
  "You are my favourite notification.",
  "You make distance feel a little smaller.",
  "I am proud of the person you are.",
  "Every memory with you is precious.",
  "Because you're my bubuu. Just you. 💗"
];
const grid=document.getElementById('reasonGrid');
reasons.forEach((reason,i)=>{
  const card=document.createElement('button');
  card.className='reason';
  card.innerHTML=`<span class="heart">♡</span><span class="prompt">Tap to open ${i+1}</span><span class="answer"></span>`;
  card.querySelector('.answer').textContent=reason;
  card.addEventListener('click',()=>card.classList.toggle('open'));
  grid.appendChild(card);
});

document.querySelectorAll('[data-photo]').forEach(input=>{
  input.addEventListener('change',event=>{
    const file=event.target.files[0];
    if(!file)return;
    const slot=input.closest('.photo-slot');
    const img=slot.querySelector('img');
    img.src=URL.createObjectURL(file);
    img.style.display='block';
    slot.querySelector('.photo-placeholder').style.display='none';
  });
});

document.getElementById('wishBtn').addEventListener('click',()=>{
  document.getElementById('wishMessage').textContent="Wish sent to the universe! ✨ May all your dreams come true, Gopi. I love you! 💗";
  for(let i=0;i<18;i++) createHeart();
});
function createHeart(){
  const heart=document.createElement('span');
  heart.className='float-heart';
  heart.textContent=['♡','♥','✧'][Math.floor(Math.random()*3)];
  heart.style.left=Math.random()*100+'%';
  heart.style.fontSize=(14+Math.random()*22)+'px';
  heart.style.animationDuration=(4+Math.random()*4)+'s';
  document.querySelector('.floating-hearts').appendChild(heart);
  setTimeout(()=>heart.remove(),8500);
}
setInterval(createHeart,1200);

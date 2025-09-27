const hamMenu=document.querySelector('.ham');

const offScreenMenu=document.querySelector('.off-screen');

hamMenu.addEventListener('click',()=>{
  hamMenu.classList.toggle('active');
  offScreenMenu.classList.toggle('active');
})
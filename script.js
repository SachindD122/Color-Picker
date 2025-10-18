let color1 = document.querySelector('#c1');
let color2 = document.querySelector('#c2');
let color3 = document.querySelector('#c3');
let dispaly = document.querySelector(".display");
color1.addEventListener('click', () => {
 navigator.clipboard.writeText(color1.innerHTML);
 dispaly.innerHTML = "COPY TO CLIPBOARD You can use it " + color1.innerHTML;
 dispaly.classList.add('add')
 setTimeout(() => {
  dispaly.classList.remove('add')
  dispaly.innerHTML = ' ';
 }, 2000);

})
color2.addEventListener('click', () => {
 navigator.clipboard.writeText(color2.innerHTML);
 dispaly.innerHTML = "COPY TO CLIPBOARD You can use it  " + color2.innerHTML;
 dispaly.classList.add('add')
 setTimeout(() => {
  dispaly.classList.remove('add')
  dispaly.innerHTML = ' ';
 }, 2000);
})
color3.addEventListener('click', () => {
 navigator.clipboard.writeText(color3.innerHTML);
 dispaly.innerHTML = "COPY TO CLIPBOARD You can use it " + color3.innerHTML;
 dispaly.classList.add('add')
 setTimeout(() => {
  dispaly.classList.remove('add')
  dispaly.innerHTML = ' ';
 }, 2000);
})
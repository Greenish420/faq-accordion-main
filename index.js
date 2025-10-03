

let brackets =  document.querySelectorAll('.bracket');
let texts = document.querySelectorAll('.text');
brackets.forEach((bracket,index) => {
   bracket.addEventListener('click',() => {
       texts[index].classList.toggle('active');
      
   })
})

    

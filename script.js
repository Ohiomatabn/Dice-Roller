const dice = document.getElementById('dice');

dice.addEventListener('click', () =>{
  const ranNum = Math.floor(Math.random() * 6) + 1;
  dice.setAttribute('src', `dice-${ranNum}.png`);
})
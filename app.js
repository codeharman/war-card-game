const newDeck = document.getElementById('new-deck');
const draw = document.getElementById('draw');
const score1 = document.getElementById('score1');
const score2 = document.getElementById('score2');
const reset = document.getElementById('reset');
const result = document.querySelector('.result');

const img1 = document.getElementById('card1')
const img2 = document.getElementById('card2')


let deckId = ''
let scoreCard1 = 0
let scoreCard2 = 0

reset.disabled = true

newDeck.addEventListener('click', render)

function render(){
  fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1')
      .then(res => res.json())
      .then(data => {
        deckId = data.deck_id
      })
  newDeck.disabled = true
}

draw.addEventListener('click', () => {
  fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=2`)
    .then(res => res.json())
    .then(data => {

      const array = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'JACK', 'QUEEN', 'KING', 'ACE']

      let card1Value = data.cards[0]
      let card2Value = data.cards[1]

      let card1 = array.indexOf(card1Value.value)
      let card2 = array.indexOf(card2Value.value)

      img1.innerHTML = `<img src='${card1Value.image}' />`
      img2.innerHTML = `<img src='${card2Value.image}' />`


      if(card1 > card2){
        // console.log(`Card 1 wins`)
        scoreCard1 += 1
      } else if (card1 < card2){
        // console.log(`Card 2 wins`)
        scoreCard2 += 1
      } else {
        console.log(`its tie`)
      }

      score1.innerHTML = scoreCard1
      score2.innerHTML = scoreCard2

      if(scoreCard1 === 5){
        result.innerHTML = `Computer won the game, Click on reset to play again`
        draw.disabled = true
        reset.disabled = false
      } else if(scoreCard2 === 5){
        result.innerHTML = `User won the game, Click on reset to play again`
        draw.disabled = true
        reset.disabled = false
      }


    })
})

reset.addEventListener('click', resetFn)

function resetFn() {
  scoreCard1 = 0
  scoreCard2 = 0

  score1.innerHTML = 0
  score2.innerHTML = 0

  result.innerHTML = ''

  draw.disabled = false
  reset.disabled = true
  newDeck.disabled = true

  render()
}



















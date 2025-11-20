//PREMENNE
let boredom = 50;
let hunger = 50; 
let energy = 100;

// start at 50 so you can see change
const hungerElement = document.getElementById('hunger');
const boredomElement = document.getElementById('boredom');
const energyElement = document.getElementById('energy');

const arena = 'Arena.png'
const feedingArea = 'FeedingArea.png'
const theNest = "TheNest.png"
const outside = "Outside.jpeg"

//FUNCTIONS
//render refreshne text na stramke podla premennych


function render() {
  hungerElement.textContent = hunger;
  boredomElement.textContent = boredom;
  energyElement.textContent = energy;

}
render()

// func pre buttony
function change(stat) {
  // funkcia change funguje pre vsetky butony
  // ked je pressnuta button FEED (index.hmtl riadok 24) volame funkciu change('hunger')
  // pretoze davame funkcie 'hunger' bude fungovat len code riadok 25-26 
  // atd pre vsetky buttony
  switch (stat) {
    case 'hunger':
      hunger = Math.max(0, hunger - 10);
      break;
    case 'boredom':
      boredom = Math.max(0, boredom - 10);
      break;
    case 'energy':
      energy = Math.min(100, energy + 10);
      break;
    default:
      break;
  }
  render();
}

// func pre zmenu premennych kazdych n secund
function menitPremenne() {
    boredom = Math.min(100, boredom + 1)
    hunger = Math.min(100, hunger + 1)
    energy = Math.max(0, energy - 0.5);

    render()

    if (hunger === 100)
      energy -= Math.round(Math.random() * 10)

    if (hunger <= 0)
      hunger === 0

    if (boredom === 100)
      hunger += Math.round(Math.random() * 10)  

    if (energy === 0)
      endgame()
}

// interval pre zmenu premennych kazdu secundu
setInterval(menitPremenne, 1500);

// zmenit pozadie 
function changeBackground(room) {
    document.body.style.backgroundImage = "url('"+ room +"')";
}

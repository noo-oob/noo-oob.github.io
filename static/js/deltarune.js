introtext = document.getElementById('introtext')
treeelement = document.getElementById('tree')

introtextoptions = ["Waiting for something to happen?", "Everything is going to be okay.", "Something is behind the tree.", "You've been living here for as long as you can remember.", "Are we connected?", "How much longer now?", "But it is still waiting.", "Darker yet darker.", "Close your eyes.", "Surrounded by so much chaos.", "Then, suddenly, the sky above cracked open, and a white beam of light reached down into the Earth.", "Are you sure this is how you want this story to end?"]

introtextstring = introtextoptions[Math.floor(Math.random() * introtextoptions.length)];
introtextindex = 2

function advancetext(){
  introtext.textContent = "* ".concat(introtextstring.slice(0,introtextindex));
  introtextindex = introtextindex + 1
  if (introtextstring.length > introtextindex - 2) {
    setTimeout(advancetext, 40)
  }
}

window.onload = function() {
  advancetext()
};

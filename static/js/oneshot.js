function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function preloadImage(url)
{
    var img=new Image();
    img.src=url;
}

function secondsToMinutes(seconds)
{
  minute = Math.floor(seconds / 60);
  second = Math.floor(seconds - minute * 60);
  minute = minute.toString();
  second = second.toString();
  if (second.length == 1){
    second = "0".concat(second)
  }
  msstr = minute.concat(':', second)
  return msstr
}

function isMobile() {
    if (/Mobi/i.test(window.navigator.userAgent)){
        return true
    }

    if (localStorage.mobile) {
        return true
    }

    var mobile = ['iphone','ipad','android','blackberry','nokia','opera mini','windows mobile','windows phone','iemobile'];
    for (var i in mobile) if (navigator.userAgent.toLowerCase().indexOf(mobile[i].toLowerCase()) > 0) return true;

    return false
}

if (isMobile()){
    var mobilewindow = document.getElementById('isMobileWindow')
    var mobileyes = document.getElementById('isMobileYes')
    var mobileno = document.getElementById('isMobileNo')

    mobilewindow.style.display = 'block'

    mobileno.onclick = function(){
        document.getElementById('isMobileWindow').remove()
    }
}
else{
    document.getElementById('isMobileWindow').remove()
}

window.ctimezone = "America/New_York" // America/New_York

function convertTZ(date, tzString) {
    return new Date((typeof date === "string" ? new Date(date) : date).toLocaleString("en-US", {timeZone: tzString}));
}

var ctime = ""
var doubledigit = false
var currentdragging = null

var mx = 0
var my = 0

var offsetx = 0
var offsety = 0

var dmup = []

var tboiruffle = null

window.RufflePlayer = window.RufflePlayer || {};
    window.addEventListener("load", (event) => {
        const ruffle = window.RufflePlayer.newest();
        const player = ruffle.createPlayer();
        const container = document.getElementById("tboiembed");
        container.appendChild(player);
        player.ruffle().load({
          url: "static/swf/tboi.swf",
        }).then(() => {
          player.ruffle().suspend();
          player.ruffle().volume = 0
        });

        player.style.width = "500px";
        player.style.height = "375px";

        tboiruffle = player.ruffle()
});

document.addEventListener('mousemove', function(event) {
    mx = event.clientX
    my = event.clientY

    if (currentdragging){
        currentdragging.style.top = my + offsety + 'px'
        currentdragging.style.left = mx + offsetx + 'px'
    }
});

var timezones = 0

timeelementcheck = document.getElementById('time')
function timeupdatefunction() {
    var epoch = Date.now()
    var loctimezone = new Date().getTimezoneOffset()*-60000

    epoch = epoch - (loctimezone)

    var millisecondsctime = convertTZ(Date(), window.ctimezone).getTime()
    var timezonenum = (epoch-millisecondsctime)/3600000

    timezonenum = -1*(Math.round(timezonenum * 2)/2)

    timezones = timezonenum.toString()

    if (!timezones.startsWith('-'))
    {
        timezones = "+" + timezones
    }

    let options = {
    timeZone: window.ctimezone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'}

    formatter = new Intl.DateTimeFormat([], options);

    ctime = formatter.format(new Date()).split(', ')[1]
    ctime = ctime.split(':')

    if (ctime[0].length < 2){
        doubledigit = false
    }
    else {
        doubledigit = true
    }

    var ends = ctime[2].split(' ')[1]

    ctime = ctime[0]+':'+ctime[1]
    if (ends){
        ctime += ' '+ends
    }

    if (!doubledigit){
        ctime = '0' + ctime
    }

    if (document.getElementById('time').textContent != ctime) {
        document.getElementById('time').textContent = ctime
    }
}

if (timeelementcheck){
    timeupdatefunction()
    document.getElementById('timezonetext').textContent = document.getElementById('timezonetext').textContent.replace('$timezone', timezones)
    const timeupdate = setInterval(timeupdatefunction, 1000);
}

background = document.querySelector('.background')
if (background)
{
    wallpapers = ['Asteroid.png', 'Cafe.png', 'Catwalks.png', 'Messiah.png', 'MyBurdenisLight.png', 'Navigate.png', 'Reflection.png', 'Courtyard.png']
    wallpaperoffset = ['top', 'top', 'top', 'top', 'top', 'bottom 70px', 'bottom 70px', 'bottom 70px']

    for (let w of wallpapers) {
      preloadImage("url(../themeFiles/oneshotThemeFiles/wallpapers/".concat(w, ')'))
    }

    num = 4
    preloadImage("url(../themeFiles/oneshotThemeFiles/wallpapers/".concat(wallpapers[num+1], ')'))

    if (document.cookie){
        if (getCookie('wallpaper')){
            num = parseInt(getCookie('wallpaper'))

            bgtext.textContent = "Background: ".concat(wallpapers[num])
        }
    }

    background.style.setProperty('--wallpaper', "url(../themeFiles/oneshotThemeFiles/wallpapers/".concat(wallpapers[num], ')'))
    background.style.setProperty('--wallpaperoffset', wallpaperoffset[num])

    bgbutton = document.getElementById('bgbutton')
    bgtext = document.getElementById('bgtext')
    bgbutton.onclick = function(){
      num += 1
      if (num > 7) {
        num = 1
      }

      pnum = num + 1
      if (pnum > 7) {
        pnum = 1
      }

      preloadImage("url(../themeFiles/oneshotThemeFiles/wallpapers/".concat(wallpapers[pnum], ')'))

      bgtext.textContent = "Background: ".concat(wallpapers[num])

      document.cookie = "wallpaper=".concat(num)

      background.style.setProperty('--wallpaper', "url(../themeFiles/oneshotThemeFiles/wallpapers/".concat(wallpapers[num], ')'))
      background.style.setProperty('--wallpaperoffset', wallpaperoffset[num])
    }
}

// apps
function setUpApp(nameofapp, index, array){
    let appopener = document.getElementById(nameofapp+'App')
    let appWindow = document.getElementById(nameofapp+'Window')
    let appX = document.getElementById(nameofapp+'X')
    let appTitleBar = document.getElementById(nameofapp+'Title')

    appopener.onclick = function(){
        appWindow.style.display = 'block'
    };

    appopener.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
      }
    }

    appopener.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    appX.onclick = function(){
        appWindow.style.display = 'none'
    };

    appX.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
      }
    }

    appX.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    appTitleBar.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/draggable.png'), pointer";
      }
    }

    appTitleBar.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    appTitleBar.onmousedown = function(){
        if (!currentdragging){
            offsetx = parseInt(appWindow.style.left, 10) - mx
            offsety = parseInt(appWindow.style.top, 10) - my
            currentdragging = appWindow
            document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/dragging.png'), pointer";
        }
    };

    function mupfunction(){
        if (currentdragging == appWindow){
            currentdragging = null
            if (appTitleBar.matches(':hover')){
              document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/draggable.png'), pointer";
            }
            else {
              document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
            }
        }
    }

    dmup.push(mupfunction)
}

const appnames = ['jukebox', 'document', 'fun', 'settings']
appnames.forEach(setUpApp)

// buttons
const buttypes = ['button', 'sbutton', 'checkbutton']
buttypes.forEach((btype) => {
  let btyped = document.getElementsByClassName(btype)
  btyped = [].slice.call(btyped);
  btyped.forEach((buttonelement) => {
    buttonelement.onmouseenter = function(){
      if (!currentdragging) {
        buttonelement.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
      }
      else {
        buttonelement.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/dragging.png'), pointer";
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/dragging.png'), pointer";
      }
    }

    buttonelement.onmouseleave = function(){
      if (!currentdragging) {
        buttonelement.style.cursor = "";
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    buttonelement.onmouseup = function(){
      buttonelement.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
    }
  })
})

// jukebox
var jstate = false

jukeboxPlay = document.getElementById('jukeboxbutton')
jukeboxniko = document.getElementById('nikojuke')
jukeboxgram = document.getElementById('grammaphone')
jukeboxsong = document.getElementById('jukeboxsong')
jukeboxtime = document.getElementById('jukeboxtime')

jukeboxsong.oncanplaythrough = function() {jukeboxtime.textContent = secondsToMinutes(jukeboxsong.currentTime).concat(" / ", secondsToMinutes(jukeboxsong.duration))}
jukeboxsong.ontimeupdate = function() {jukeboxtime.textContent = secondsToMinutes(jukeboxsong.currentTime).concat(" / ", secondsToMinutes(jukeboxsong.duration))}

jukeboxPlay.onclick = function(){
  jstate = !jstate

  if (jstate){
    background.style.setProperty('--jukeboxbutton', "url(../themeFiles/oneshotThemeFiles/jukebox/stop.png)");
    jukeboxniko.src = "./static/themeFiles/oneshotThemeFiles/jukebox/niko_jam.gif"
    jukeboxgram.src = "./static/themeFiles/oneshotThemeFiles/jukebox/grammaphone.gif"
    jukeboxsong.volume = 0.2
    jukeboxsong.play();
  }
  else {
    background.style.setProperty('--jukeboxbutton', "url(../themeFiles/oneshotThemeFiles/jukebox/play.png)");
    jukeboxniko.src = "./static/themeFiles/oneshotThemeFiles/jukebox/niko_sleep.gif"
    jukeboxgram.src = "./static/themeFiles/oneshotThemeFiles/jukebox/grammaphone.png"
    jukeboxsong.pause();
    jukeboxsong.currentTime = 0;
  }
}

// options for settings
var skipboot = getCookie('skipbootup')
if (skipboot == undefined) {
  document.cookie = 'skipbootup=false'
  skipboot = false
}
else {
  skipboot = (skipboot == 'true')
}

skipbootbutton = document.getElementById('skipbootupbutton')
if (!skipboot){
  skipbootupbutton.style.setProperty('--bgsizecheck', '0%')
}
else {
  skipbootupbutton.style.setProperty('--bgsizecheck', '75%')
}

skipbootbutton.onclick = function(){
  skipboot = !skipboot

  document.cookie = 'skipbootup='.concat(skipboot.toString())

  if (!skipboot){
    skipbootupbutton.style.setProperty('--bgsizecheck', '0%')
  }
  else {
    skipbootupbutton.style.setProperty('--bgsizecheck', '75%')
  }
}

// text files
function setUpText(nameoffile, index, array){
    let txtopener = document.getElementById(nameoffile+'opener')
    let txtWindow = document.getElementById(nameoffile+'window')
    let txtX = document.getElementById(nameoffile+'X')
    let txtTitleBar = document.getElementById(nameoffile+'titlebar')

    txtopener.onclick = function(){
        txtWindow.style.display = 'block'
    };

    txtopener.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
      }
    }

    txtopener.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    txtX.onclick = function(){
        txtWindow.style.display = 'none'
    };

    txtX.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/hover.png'), pointer";
      }
    }

    txtX.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    txtTitleBar.onmouseenter = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/draggable.png'), pointer";
      }
    }

    txtTitleBar.onmouseleave = function(){
      if (!currentdragging) {
        document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
      }
    }

    txtTitleBar.onmousedown = function(){
        if (!currentdragging){
            offsetx = parseInt(txtWindow.style.left, 10) - mx
            offsety = parseInt(txtWindow.style.top, 10) - my
            currentdragging = txtWindow
            document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/dragging.png'), pointer";
        }
    };

    function mupfunction(){
        if (currentdragging == txtWindow){
            currentdragging = null
            if (txtTitleBar.matches(':hover')){
              document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/draggable.png'), pointer";
            }
            else {
              document.body.style.cursor = "url('./static/themeFiles/oneshotThemeFiles/mouse/default.png'), pointer";
            }
        }
    }

    dmup.push(mupfunction)
}

const textfiles = ['aboutme', 'myexperience', 'myprojects', 'gamesiplay', 'dog', 'invert', 'tboi', 'arch']
textfiles.forEach(setUpText)

// tboi extra code for embed
var tboiX = document.getElementById('tboiX')
var tboiopener = document.getElementById('tboiopener')
var tboiWindow = document.getElementById('tboiwindow')

tboiX.onclick = function(){
  tboiwindow.style.display = 'none';
  tboiruffle.volume = 0;
  tboiruffle.suspend();
};

tboiopener.onclick = function(){
  tboiwindow.style.display = 'block';
  tboiruffle.volume = 1;
  tboiruffle.resume();
};

// mouse up functions for both documents files and apps

document.onmouseup = function(){
  dmup.forEach((t, i, a) => {
    t();
  })
}

// archipelago
var archwindow = document.getElementById('archwindow')
var archimg = document.getElementById('archipelagoimg')

addEventListener("keydown", function(event){
  if (archwindow.style.display == 'block'){
    if (event.key == 'g'){
      var audio = new Audio('./media/1.mp3');
      audio.play();

      archimg.src = './media/arch1.png';
    }
    if (event.key == 'h'){
      var audio = new Audio('./media/2.mp3');
      audio.play();

      archimg.src = './media/arch2.png';
    }
  }
})

var bootuplines = [
  "TWMBIOS(C)X021 TWM ENTERPRISE, INC.",
  "",
  "XIDON 2290-B ACPI BIOS Revision 1043",
  "CPU: YTEC(R) Y-4430M CPU @1.650GHz",
  "",
  "Checking LPRAM$",
  "2048KB OK",
  "",
  "Finishing Boot Sequence$"
]

startupb = document.getElementById('startup')
startuplogo = document.getElementById('startuplogo')
startuptext = document.getElementById('startuptext')
var waitingforclick = true
var stupi = 1
var holdstartup = ''

if (!skipboot && !isMobile()) {
  setTimeout(() => {
    startuplogo.style.display = 'block'

    setTimeout(async () => {
      startuptext.onclick = async function() {
        startuptext.style.setProperty('--startuptextcursor', 'url(../themeFiles/oneshotThemeFiles/mouse/default.png),default')
        waitingforclick = false
        startuptext.onclick = null

        startuptext.textContent = ''

        await sleep(500);

        for (let t of bootuplines) {
          if (t.endsWith('$')){
            t = t.substring(0, t.length - 1)
            startuptext.textContent += t
            holdstartup = startuptext.innerHTML

            stupi = 0
            for (let doti = 0; doti < 6; doti++) {
              await sleep(250);
              stupi += 1;
              if (stupi > 3) {
                stupi = 1
              }

              startuptext.innerHTML = holdstartup
              startuptext.textContent += '.'.repeat(stupi)
            }
            startuptext.innerHTML += '\n'

            await sleep(100);
          }
          else {
            startuptext.textContent += t
            startuptext.innerHTML += '\n'
            if (t != ''){
              await sleep(350);
            }
            else {
              await sleep(150);
            }
          }
        }

        startuptext.innerHTML += '\n'
        startuptext.textContent += 'Welcome to The World Machine'

        var startup = new Audio('./static/themeFiles/oneshotThemeFiles/startup/startup.wav');
        startup.volume = 0.2
        startup.play();

        for (let fadei = 0; fadei < 100; fadei++) {
          startupb.style.opacity = (100 - fadei)/100
          startupb.style.filter = 'alpha(opacity=' + ((100 - fadei)/100) * 100 + ")";
          await sleep(15);
        }

        startupb.style.display = 'none'

        startupb.remove();
      }

      while (waitingforclick) {
        startuptext.textContent = 'Click to start booting sequence'.concat('.'.repeat(stupi));
        stupi += 1;
        if (stupi > 3) {
          stupi = 1
        }
        await sleep(500);
      }
    }, 500)
  }, 250)
}
else {
  startupb.remove();
}

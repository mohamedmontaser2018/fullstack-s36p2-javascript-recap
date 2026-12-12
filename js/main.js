var menu = document.getElementById("menu");
var out = document.getElementById("output");
var play = document.getElementById("playground");
var current = 0;

function log() {
  var parts = [];
  for (var i = 0; i < arguments.length; i++) {
    var a = arguments[i];
    parts.push(typeof a === "object" ? JSON.stringify(a) : String(a));
  }
  out.textContent += parts.join(" ") + "\n";
}

function open(i) {
  current = i;
  document.querySelectorAll("#menu button").forEach(function (b, k) { b.classList.toggle("active", k === i); });
  document.getElementById("title").textContent = lessons[i].title;
  document.getElementById("desc").textContent = lessons[i].desc;
  // show the body of the function as the lesson code
  var src = lessons[i].run.toString();
  document.getElementById("code").textContent = src.slice(src.indexOf("{") + 1, src.lastIndexOf("}")).replace(/^\n/, "");
  out.textContent = "";
  play.innerHTML = "";
}

lessons.forEach(function (l, i) {
  var b = document.createElement("button");
  b.className = "nav-link text-start text-white";
  b.textContent = l.title;
  b.onclick = function () { open(i); };
  menu.appendChild(b);
});

document.getElementById("run").onclick = function () {
  out.textContent = "";
  try { lessons[current].run(log, play); } catch (e) { log("Error:", e.message); }
};
open(0);

// Each lesson: title, short description and a function that is shown AND run.
// log() writes to the output box, $ is the playground div.
var lessons = [
  { title: "1. Output", desc: "innerHTML, console.log, alert, document.write (avoid after load).", run: function (log, $) {
    $.innerHTML = "<h4 id='ahmed'>hello from main.js</h4>";
    document.getElementById("ahmed").style.textAlign = "center";   // style names are camelCase
    var x = 5;
    log(x);
  } },
  { title: "2. Variables & data types", desc: "string, number, boolean, array, object, undefined, null.", run: function (log) {
    var myName = "ahmed", age = 24, grade = false, names = ["ahmed", "hatem", 25, true], car = { name: "bmw", model: 2024, price: "2M" };
    var x;
    log(typeof myName, typeof age, typeof grade, typeof names, typeof car, typeof x, typeof null);
    log(names[2], car.model, car["name"]); // dot and bracket notation
  } },
  { title: "3. Operators", desc: "Arithmetic, ++, concatenation, == vs ===.", run: function (log) {
    var x = 16, y = 3;
    log("x % y =", x % y);
    x++; log("x++ →", x);
    var firstName = "ahmed", lastName = "hatem";
    log(firstName + " " + lastName);
    log('5 == "5" →', 5 == "5", ' | 5 === "5" →', 5 === "5");
  } },
  { title: "4. Functions", desc: "Declaration, parameters, return.", run: function (log) {
    function myfun(b, a) { return a - b; }
    log("myfun(3, 10) =", myfun(3, 10));
  } },
  { title: "5. if / else & switch", desc: "Conditions with prompt().", run: function (log) {
    var price = Number(prompt("what is the price", "150"));
    if (isNaN(price)) log("Insert Number please");
    else if (price < 100) log("price is cheap");
    else log("price is expensive");
    var club = prompt("what is the club winner champion 2025", "barca");
    switch ((club || "").toLowerCase()) {
      case "barca": log("barca!"); break;
      case "mancity": log("one champion"); break;
      default: log("unknown club");
    }
  } },
  { title: "6. String methods", desc: "indexOf, lastIndexOf, slice, substring, substr, replace, case, trim, charAt.", run: function (log) {
    var str = "please locate where locate occurs";
    log(str.indexOf("locate"), str.lastIndexOf("locate"));
    var fruits = "Apple, Banana, Kiwi";
    log(fruits.slice(7, 13), "|", fruits.slice(-12, -6), "|", fruits.substring(7, 13), "|", fruits.substr(7, 6));
    log("Please visit Microsoft".replace("Microsoft", "W3Schools"));
    log("Hello World!".toUpperCase(), "Hello World!".toLowerCase(), "[" + "   hi   ".trim() + "]", "hello world".charAt(4));
  } },
  { title: "7. Array methods", desc: "push, pop, shift, unshift, delete, concat, reverse, sort, join.", run: function (log) {
    var cars = ["ahmed", "ali", "mostafa", "sayed", "abdo", "hassan"];
    cars.unshift("aaaa"); log(cars.join(", "));
    delete cars[1]; log(cars);
    var boys = ["ahmed", "ali", "mostafa"], girls = ["aya", "nadia"];
    log(boys.concat(girls));
    log(boys.reverse());
  } },
  { title: "8. Scope & Math", desc: "Global vs local, Math helpers.", run: function (log) {
    var x = 8;               // global
    function myFunction() { var x = 1; return x; } // local
    log("local:", myFunction(), " global:", x);
    log(Math.round(4.5), Math.pow(8, 2), Math.sqrt(64), Math.abs(-3.2), Math.ceil(4.001), Math.floor(5.995));
    log("random 1-10:", Math.ceil(Math.random() * 10));
  } },
  { title: "9. Loops", desc: "for, while, for…in.", run: function (log, $) {
    var names = ["ahmed", "hatem", "ali", "mohamed"], cartoona = "";
    for (var i = 0; i < names.length; i++) cartoona += "<li>" + names[i] + "</li>";
    $.innerHTML = "<ul>" + cartoona + "</ul>";
    var person = { names: "ahmed", age: 30, salary: "5000", faculty: "science" };
    for (var key in person) log(key, "→", person[key]);
    var j = 0; while (j < 3) { log("while", j); j++; }
  } },
  { title: "10. Form validation", desc: "Return false to stop submit and show an error message.", run: function (log, $) {
    $.innerHTML = `<form id="f" class="row g-2">
      <input class="form-control" id="userName" placeholder="User name (5-15)">
      <input class="form-control" id="email" placeholder="Email">
      <button class="btn btn-primary">Register</button><p id="errorMessage"></p></form>`;
    document.getElementById("f").onsubmit = function () {
      var userName = document.getElementById("userName").value, email = document.getElementById("email").value;
      var errorMessage = document.getElementById("errorMessage"), text = "";
      errorMessage.style.textAlign = "center";
      errorMessage.style.color = "red";
      if (userName == "" || email == "") text = "please Insert Valid Data";
      else if (userName.length < 5 || userName.length > 15) text = "please Insert 5-15 character in username";
      else if (email.indexOf("@") == -1) text = "Please Enter Valid Email";
      else { text = "Registered ✔"; errorMessage.style.color = "green"; }
      errorMessage.innerHTML = text;
      return false;
    };
    log("Try the form in the playground ↓");
  } },
  { title: "11. DOM select & attributes", desc: "getElementsByClassName, setAttribute, querySelectorAll, parent/children.", run: function (log, $) {
    $.innerHTML = '<div id="main"><h2 class="hello">one</h2><h2 class="hello">two</h2><h2 class="hello">three</h2></div>';
    var x = document.getElementsByClassName("hello");
    for (var i = 0; i < x.length; i++) x[i].style.color = "red";
    x[1].setAttribute("id", "how");
    log(x[1].getAttribute("id"));
    var main = document.querySelector("#main");
    log(main.firstElementChild.textContent, main.lastElementChild.textContent, main.parentNode.id);
  } },
  { title: "12. Create elements", desc: "createElement, createTextNode, appendChild.", run: function (log, $) {
    var newDiv = document.createElement("div");
    var myText = document.createTextNode("Hello world!");
    newDiv.appendChild(myText);
    newDiv.id = "ahmed";
    newDiv.className = "mohamed alert alert-info";
    $.innerHTML = "";
    $.appendChild(newDiv);
    log(newDiv.outerHTML);
  } },
  { title: "13. Events", desc: "addEventListener, event object, data-* attributes, to-do list.", run: function (log, $) {
    $.innerHTML = `<p class="world fs-4">Hello world</p>
      <button class="btn btn-success" data-color="green">Green</button> <button class="btn btn-danger" data-color="red">Red</button>
      <form id="todo" class="mt-3 d-flex gap-2"><input id="task" class="form-control" placeholder="task"><button class="btn btn-dark">Add</button></form><ul id="tasks"></ul>`;
    $.querySelectorAll("[data-color]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        document.querySelector(".world").style.color = b.dataset.color;
        log("e.type:", e.type, "| e.target:", e.target.textContent);
      });
    });
    document.getElementById("todo").onsubmit = function () {
      var task = document.querySelector("#task").value;
      var li = document.createElement("li");
      li.innerHTML = task;
      document.getElementById("tasks").appendChild(li);
      document.querySelector("#task").value = "";
      return false;
    };
  } },
  { title: "14. BOM: location, navigator, timers", desc: "window.location, navigator, setTimeout, setInterval.", run: function (log, $) {
    log("href:", location.href); log("protocol:", location.protocol, "host:", location.hostname, "path:", location.pathname);
    log("platform:", navigator.platform, "| language:", navigator.language);
    $.innerHTML = '<h3 id="clock"></h3><button class="btn btn-danger" id="stop">Stop clock</button>';
    var myVar = setInterval(function () {
      var d = new Date();
      var el = document.getElementById("clock"); if (el) el.textContent = d.toLocaleTimeString();
    }, 1000);
    document.getElementById("stop").onclick = function () { clearInterval(myVar); };
    setTimeout(function () { log("setTimeout: this line appeared after 3s"); }, 3000);
  } },
  { title: "15. JSON & getters", desc: "JSON.stringify / parse, object getter.", run: function (log) {
    var person = { firstName: "ahmed", language: "ar", get lang() { return this.language; } };
    var myString = JSON.stringify(person);
    log(myString); log(JSON.parse(myString).firstName, person.lang);
  } },
  { title: "16. API: XHR, fetch, async/await", desc: "Same request three ways.", run: async function (log, $) {
    var response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=6");
    var data = await response.json();
    $.innerHTML = data.map(function (p) { return `<img src="${p.thumbnailUrl}" class="m-1 rounded" title="${p.title}">`; }).join("");
    log("async/await loaded", data.length, "photos");
  } }
];

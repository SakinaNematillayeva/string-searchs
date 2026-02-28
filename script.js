var word = prompt("Enter word!");
var reslt = "";

for (var i = word.length - 1; i > 0; i--) {
  reslt += word[i];
}

alert(reslt);

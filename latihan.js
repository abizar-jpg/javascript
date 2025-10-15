const judul = document.getElementById("judul");
const tombol = document.getElementById("tombol");
const b1 = document.getElementById("b1");
const b2 = document.getElementById("b2");
const b3 = document.getElementById("b3");
const b4 = document.getElementById("b4");
const b5 = document.getElementById("b5");

tombol.addEventListener("click", function() {
  document.body.style.backgroundColor = "#fdf7ef";
  judul.style.color = "#6b3b3bff";
  judul.style.textAlign = "center";
  judul.style.fontFamily = "Arial";

  const hewan = [b1, b2, b3, b4, b5];
  hewan.forEach(function(item) {
    item.style.color = "#050505ff";
    item.style.backgroundColor = "#ca9c6f";
    item.style.padding = "8px";
    item.style.margin = "5px";
    
  });

});

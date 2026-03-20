function loadPage(page, btn) {
  document.getElementById("frame").src = page;

  // remove active from all
  let buttons = document.querySelectorAll(".sidebar button");
  buttons.forEach(b => b.classList.remove("active"));

  // add active to clicked
  btn.classList.add("active");
}

// default load
window.onload = function() {
  document.querySelector(".sidebar button").click();
}
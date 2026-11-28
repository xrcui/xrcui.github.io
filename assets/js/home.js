// Home page: on small screens, close the navigation menu after a link to a
// section of the page is chosen, so that the section is not hidden behind it.
document.addEventListener("DOMContentLoaded", function () {
  var menu = document.getElementById("navbarNav");
  var toggler = document.querySelector(".navbar-toggler");
  if (!menu || !toggler) return;
  var links = menu.querySelectorAll('a.nav-link[href*="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        menu.classList.remove("show");
        toggler.classList.add("collapsed");
        toggler.setAttribute("aria-expanded", "false");
      }
    });
  }
});

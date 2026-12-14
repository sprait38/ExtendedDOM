const kotiki = document.getElementById('kotiki');
const kotikImg = document.getElementById('KotikImg');

kotiki.addEventListener('click', function (event) {
  const kotik = event.target.closest('a');

  if (!kotik) return;
  showKotik(kotik.href, kotik.title);
  event.preventDefault();
});

function showKotik(href, title) {
  kotikImg.src = href;
  kotikImg.alt = title;
}
const episodes = [
  { title: "닿지 않는 물", height: 4344, href: "?episode=1" },
  { title: "한 알씩", height: 4114, href: "../작품2/index.html" },
  { title: "두 모금", height: 3125, href: "../작품3/index.html" },
];
const requested = Number(new URLSearchParams(location.search).get("episode"));
const current = Number.isInteger(requested) && requested >= 1 && requested <= episodes.length ? requested : 1;
const episode = episodes[current - 1];
const title = `${current}화 ${episode.title}`;
document.title = `${title} | 두 모금`;
document.querySelector("#episode-title").textContent = title;
const comic = document.querySelector("#comic");
comic.height = episode.height;
comic.src = `${current}화.png`;
comic.alt = `두 모금 ${title} 전체 20컷`;

function button(label, href) {
  const item = document.createElement(href ? "a" : "span");
  item.className = href ? "button" : "button disabled";
  item.textContent = label;
  if (href) item.href = href;
  else item.setAttribute("aria-disabled", "true");
  return item;
}

episodes.forEach(({ href }, index) => {
  const number = index + 1;
  const link = button(`${number}화`, href);
  if (number === current) link.setAttribute("aria-current", "page");
  document.querySelector("#episodes").append(link);
});

document.querySelectorAll(".reader-nav").forEach(nav => {
  nav.append(
    button("이전 화", episodes[current - 2]?.href),
    button("작품 목록", "../index.html#works"),
    button("다음 화", episodes[current]?.href),
  );
});

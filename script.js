const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((section) => observer.observe(section));

const spider = document.querySelector('.cursor-spider-1');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let spiderX = mouseX;
let spiderY = mouseY;

window.addEventListener('pointermove', (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;
});

const animateSpider = () => {
  spiderX += (mouseX - spiderX) * 0.12;
  spiderY += (mouseY - spiderY) * 0.12;

  spider.style.transform = `translate(${spiderX}px, ${spiderY}px)`;

  requestAnimationFrame(animateSpider);
};

if (spider) {
  spider.style.left = '0px';
  spider.style.top = '0px';
  animateSpider();
}

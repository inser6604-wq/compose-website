
//brand strength js
document.addEventListener("DOMContentLoaded", () => {
  const strengthEl = document.querySelector(".strength");
  if (!strengthEl) return;

  const dts = strengthEl.querySelectorAll("dl dt");
  const dds = strengthEl.querySelectorAll("dl dd");
  const imageEl = strengthEl.querySelector(".image img");
  const textEl = strengthEl.querySelector(".text p");

  const closeAll = () => dds.forEach(dd => (dd.style.display = "none"));

  dts.forEach((dt) => {
    dt.addEventListener("click", () => {
      dts.forEach((x) => x.classList.remove("selected"));
      dt.classList.add("selected");
      closeAll();
      const dd = dt.nextElementSibling;
      if (dd && dd.tagName === "DD") dd.style.display = "block";

      const src = dt.dataset.background;
      if (src && imageEl) {
        imageEl.style.opacity = "0";
        setTimeout(() => {
          imageEl.src = src;
          imageEl.style.opacity = "1";
        }, 200);
      }

      const t = dt.dataset.text;
      if (textEl) textEl.textContent = t || "";
    });
  });

  // 초기화
  const firstDt = dts[0];
  if (firstDt && imageEl) {
    imageEl.src = firstDt.dataset.background;
    if (textEl) textEl.textContent = firstDt.dataset.text || "";
    
    const firstDd = firstDt.nextElementSibling;
  if (firstDd && firstDd.tagName === "DD") firstDd.style.display = "block";
  }
});

//faq js
const buttons = document.querySelectorAll('.faq-title')

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const faqItem = btn.closest('.faq');
    const isActive = faqItem.classList.contains('active')
    removeActiveClasses();
    if(!isActive){
      faqItem.classList.add('active');
    };
  });
});

function removeActiveClasses(){
  buttons.forEach((btn) => {
  btn.closest('.faq').classList.remove('active');
  });
};

/* stattup process-tab */
const tabs = document.querySelectorAll('.btn li');
const contents = document.querySelectorAll('.tabContents > div');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.alt);
    if (target) target.classList.add('active');
  });
});

/* expect-cost js */
const barFills = document.querySelectorAll('.bar-fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.style.getPropertyValue('--w');
      fill.style.width = targetWidth;
    } else {
      entry.target.style.width = '0%';
    }
  });
}, { threshold: 0.3 });

barFills.forEach(bar => observer.observe(bar));

//store-situation js
const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

if (track && slides.length > 0) {
  let current = 0;
  
  function getSlideWidth() {
    return slides[0].offsetWidth + 16; // gap 16px 포함
  }

function moveTo(index) {
  const max = slides.length - 1;
  current = Math.max(0, Math.min(index, max));
  const slideWidth = slides[0].offsetWidth;
  const wrapWidth = track.parentElement.offsetWidth;
  const center = (wrapWidth - slideWidth) / 2;
  const offset = current * (slideWidth + 16);
  track.style.transform = `translateX(${center - offset}px)`;
}
if (track && slides.length > 0) {
  let current = 0;
  moveTo(0);
}

  prevBtn.addEventListener('click', () => moveTo(current - 1));
  nextBtn.addEventListener('click', () => moveTo(current + 1));

  // autoplay
  let autoplay = setInterval(() => {
    current >= slides.length - 1 ? moveTo(0) : moveTo(current + 1);
  }, 3000);

  [prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoplay);
      autoplay = setInterval(() => {
        current >= slides.length - 1 ? moveTo(0) : moveTo(current + 1);
      }, 3000);
    });
  });
}

// cost 페이지 바
const costBars = document.querySelectorAll('.cost-list .bar-fill');
const costObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.style.getPropertyValue('--w');
    } else {
      entry.target.style.width = '0%';
    }
  });
}, { threshold: 0.3 });

costBars.forEach(bar => costObserver.observe(bar));

// store 페이지 바
const storeBars = document.querySelectorAll('.store-bar .bar-fill');
const storeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.style.getPropertyValue('--w');
    } else {
      entry.target.style.width = '0%';
    }
  });
}, { threshold: 0.3 });

storeBars.forEach(bar => storeObserver.observe(bar));

/* menu js */
function initAll() {
  header();
  countUp();

  const tabBtns = document.querySelectorAll('.menu-main-tab button');
  const tabContents = document.querySelectorAll('.menu-content');
  const filterChip = document.querySelector('.menu-filter-chip');
  const bestGrid = document.querySelector('#best > .menu-grid');

  if (tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');

      if (filterChip) {
        filterChip.style.display = btn.dataset.tab === 'best' ? 'flex' : 'none';
      }
      // 베스트 카드 다시 보이기
      if (bestGrid) bestGrid.style.display = '';
    });
  });

  const catBtns = document.querySelectorAll('.menu-filter-chip button');
  const categories = document.querySelectorAll('.menu-category');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      categories.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(btn.dataset.cat).classList.add('active');

      // 베스트 카드 숨기기
      if (bestGrid) bestGrid.style.display = 'none';
    });
  });

  categories.forEach((c, i) => {
    c.classList.toggle('active', i === 0);
  });

}
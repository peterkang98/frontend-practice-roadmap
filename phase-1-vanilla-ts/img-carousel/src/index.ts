let currentIndex: number = 0;

const carouselContainer = document.getElementById("carousel-con") as HTMLDivElement;
const carouselTrack = document.getElementById("carousel-tra") as HTMLDivElement;
const dotContainer = document.getElementById("dot-con") as HTMLDivElement;

const slideLen = carouselTrack.childElementCount;

function autoSlide(): void {
  currentIndex = currentIndex < slideLen - 1 ? currentIndex + 1 : 0;
  render();
}

let intervalId = window.setInterval(autoSlide, 4000);

carouselContainer.addEventListener('click', (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.className === "next") {
    currentIndex = currentIndex < slideLen - 1 ? currentIndex + 1 : 0;
    restartInterval();
    render();
  } else if (target.className === "prev") {
    currentIndex = currentIndex <= 0 ? slideLen - 1 : currentIndex - 1;
    restartInterval();
    render();
  } else if (target.className === "dot") {
    currentIndex = Number(target.dataset.slide);
    render();
  }
});

function restartInterval(): void {
  window.clearInterval(intervalId);
  window.setTimeout(() => {
    intervalId = window.setInterval(autoSlide, 4000);
  }, 3000)
}

function render(): void {
  carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

  Array.from(dotContainer.children).forEach(child => {
    const element = child as HTMLSpanElement;
    if (element.dataset.slide === String(currentIndex)) {
      element.className = 'dot active';
    } else {
      element.className = 'dot'
    }
  })
}

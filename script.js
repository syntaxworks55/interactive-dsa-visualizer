let array = [];
const container = document.getElementById("barContainer");

function generateArray() {
  container.innerHTML = "";
  const size = document.getElementById("sizeSlider").value;
  array = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);

  array.forEach((value) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value * 3}px`;
    bar.style.width = `${Math.floor(600 / size)}px`;
    bar.textContent = value;
    container.appendChild(bar);
  });
}

async function startSort() {
  const algo = document.getElementById("algorithm").value;
  if (algo === "bubble") await bubbleSort();
  else if (algo === "selection") await selectionSort();
  else if (algo === "insertion") await insertionSort();
}

async function bubbleSort() {
  const bars = container.children;
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await sleep(100);
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swapBars(bars[j], bars[j + 1]);
      }

      bars[j].style.backgroundColor = "#4caf50";
      bars[j + 1].style.backgroundColor = "#4caf50";
    }
  }
}

async function selectionSort() {
  const bars = container.children;
  for (let i = 0; i < array.length; i++) {
    let min = i;
    bars[min].style.backgroundColor = "blue";
    for (let j = i + 1; j < array.length; j++) {
      bars[j].style.backgroundColor = "red";
      await sleep(100);
      if (array[j] < array[min]) {
        bars[min].style.backgroundColor = "#4caf50";
        min = j;
        bars[min].style.backgroundColor = "blue";
      } else {
        bars[j].style.backgroundColor = "#4caf50";
      }
    }
    if (min !== i) {
      [array[i], array[min]] = [array[min], array[i]];
      swapBars(bars[i], bars[min]);
    }
    bars[i].style.backgroundColor = "#4caf50";
  }
}

async function insertionSort() {
  const bars = container.children;
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > key) {
      bars[j + 1].style.height = bars[j].style.height;
      bars[j + 1].textContent = bars[j].textContent;
      array[j + 1] = array[j];
      j--;
      await sleep(100);
    }
    array[j + 1] = key;
    bars[j + 1].style.height = `${key * 3}px`;
    bars[j + 1].textContent = key;
  }
}

function swapBars(bar1, bar2) {
  let tempHeight = bar1.style.height;
  let tempText = bar1.textContent;
  bar1.style.height = bar2.style.height;
  bar1.textContent = bar2.textContent;
  bar2.style.height = tempHeight;
  bar2.textContent = tempText;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Initial array
generateArray();

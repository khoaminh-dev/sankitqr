const imageDialog = document.querySelector(".image-dialog");
const previewImage = document.querySelector("#preview-image");
const imageCaption = document.querySelector("#image-caption");

if (typeof imageDialog.showModal === "function") {
  let previewTrigger;

  for (const link of document.querySelectorAll("a[data-preview]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      previewTrigger = link;
      const caption = link.dataset.caption || link.textContent.trim();
      imageCaption.textContent = caption;
      previewImage.alt = caption;
      previewImage.src = link.href;
      imageDialog.showModal();
    });
  }

  imageDialog.addEventListener("click", (event) => {
    if (event.target !== imageDialog) return;

    const bounds = imageDialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom
    ) {
      imageDialog.close();
    }
  });

  imageDialog.addEventListener("close", () => {
    previewImage.removeAttribute("src");
    previewTrigger?.focus();
  });
}

const timer = document.querySelector("#brew-timer");
const timerValue = document.querySelector("#timer-value");
const timerToggle = document.querySelector("#timer-toggle");
const timerReset = document.querySelector("#timer-reset");
const timerStatus = document.querySelector("#timer-status");
const brewDuration = 5 * 60 * 1000;
let remainingTime = brewDuration;
let endTime = 0;
let intervalId;

function updateTimer() {
  const seconds = Math.ceil(remainingTime / 1000);
  const minutesText = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secondsText = String(seconds % 60).padStart(2, "0");
  timerValue.textContent = `${minutesText}:${secondsText}`;
  timerReset.disabled = !endTime && remainingTime === brewDuration;
}

function stopTimer() {
  window.clearInterval(intervalId);
  endTime = 0;
}

function tick() {
  remainingTime = Math.max(0, endTime - Date.now());
  if (remainingTime === 0) {
    stopTimer();
    timerToggle.textContent = "Ủ lại";
    timerStatus.textContent = "Trà đã ủ xong.";
  }
  updateTimer();
}

timerToggle.addEventListener("click", () => {
  if (endTime) {
    remainingTime = Math.max(0, endTime - Date.now());
    stopTimer();
    timerToggle.textContent = remainingTime ? "Tiếp tục" : "Ủ lại";
    timerStatus.textContent = remainingTime ? "Đã tạm dừng." : "Trà đã ủ xong.";
  } else {
    if (remainingTime === 0) remainingTime = brewDuration;
    endTime = Date.now() + remainingTime;
    intervalId = window.setInterval(tick, 200);
    timerToggle.textContent = "Tạm dừng";
    timerStatus.textContent = "";
  }
  updateTimer();
});

timerReset.addEventListener("click", () => {
  stopTimer();
  remainingTime = brewDuration;
  timerToggle.textContent = "Bắt đầu ủ trà";
  timerStatus.textContent = "Đã đặt lại thời gian ủ.";
  updateTimer();
  timerToggle.focus();
});

timer.hidden = false;

document.open();

document.write(`
<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f6f7;
  font-family: Arial, sans-serif;
  color: #30343b;
}

.widget {
  width: 350px;
  max-width: calc(100% - 32px);
  background: white;
  border: 1px solid #dedede;
  border-radius: 5px;
  padding: 18px 20px;
  box-shadow: 0 2px 8px #0000000c;
}

.verify {
  display: flex;
  align-items: center;
  gap: 13px;
  min-height: 45px;
  cursor: pointer;
}

.checkbox {
  width: 26px;
  height: 26px;
  border: 2px solid #999;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox svg {
  display: none;
  width: 19px;
  color: #219653;
}

.label { font-size: 15px; flex: 1; }

.brand { text-align: center; min-width: 75px; }

.shield {
  width: 30px;
  height: 30px;
  margin: auto;
  color: #f48120;
}

.brand strong { display: block; font-size: 12px; }
.brand small { font-size: 9px; color: #777; }

.footer {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #eee;
  margin-top: 14px;
  padding-top: 10px;
  font-size: 10px;
  color: #888;
}

.success .checkbox { border-color: #219653; }
.success .checkbox svg { display: block; }
.success .label { color: #219653; }

/* Popup */
.overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.35);
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 10;
}

.overlay.show { display: flex; }

.popup {
  width: 360px;
  max-width: 100%;
  background: white;
  border-radius: 9px;
  padding: 25px;
  box-shadow: 0 10px 40px #0003;
  animation: appear .2s ease-out;
}

@keyframes appear {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.popup-header h3 {
  margin: 0;
  font-size: 19px;
}

.close {
  border: 0;
  background: none;
  font-size: 23px;
  color: #888;
  cursor: pointer;
}

.popup p {
  font-size: 14px;
  line-height: 1.5;
  color: #666;
}

.confirm-box {
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
  cursor: pointer;
}

.confirm-box input {
  width: 20px;
  height: 20px;
  accent-color: #e87920;
  cursor: pointer;
}

.confirm-box span {
  font-size: 15px;
  font-weight: 500;
}

.continue {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 5px;
  background: #e87920;
  color: white;
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
}

.continue:hover { background: #d66b16; }
.continue:disabled { opacity: .5; cursor: not-allowed; }

.message {
  font-size: 12px;
  color: #219653;
  margin-top: 12px;
  display: none;
}


/* Shortcut guide */
.shortcut-guide {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 20px 0;
}

.shortcut-step {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-radius: 12px;
  background: #f5f5f7;
  border: 1px solid #e5e5e9;
}

.step-label {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #777;
}

.shortcut-keys {
  display: flex;
  align-items: center;
  gap: 6px;
}

.shortcut-keys kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  padding: 6px 10px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: #333;
  background: #fff;
  border: 1px solid #d5d5dc;
  border-bottom: 3px solid #c5c5ce;
  border-radius: 7px;
  box-shadow: 0 2px 4px rgba(0,0,0,.05);
}

.shortcut-keys .plus {
  color: #999;
  font-size: 12px;
}

.shortcut-keys .windows-key {
  padding: 6px 9px;
}

</style>
</head>
<body>

<div class="widget" id="widget">
  <div class="verify" id="verify" role="button" tabindex="0">
    <div class="checkbox">
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="3">
        <path d="M4 12l5 5L20 6"/>
      </svg>
    </div>

    <div class="label" id="label">Verify you are human</div>

    <div class="brand">
      <svg class="shield" viewBox="0 0 40 40">
        <path d="M20 2L36 8V19C36 29 29 35 20 39C11 35 4 29 4 19V8Z"
          fill="currentColor"/>
        <path d="M12 20L18 26L29 14"
          stroke="white" stroke-width="3" fill="none"/>
      </svg>
      <strong>Human Check</strong>
      <small>Verification</small>
    </div>
  </div>

  <div class="footer">
    <span>Privacy · Terms</span>
    <span>Human verification</span>
  </div>
</div>


<!-- Popup -->
<div class="overlay" id="overlay">
  <div class="popup">
    <div class="popup-header">
      <h3>To verify your request</h3>
      <button class="close" id="close" aria-label="Close">&times;</button>
    </div>

    <p>Follow the instructions below</p>

    <!-- Steps -->
    <div class="shortcut-guide">

      <div class="shortcut-step">
        <span class="step-label">STEP 01</span>
        <div class="shortcut-keys">
          <kbd class="windows-key">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
              <path d="M2 4.5 10.5 3.3v8H2V4.5Zm9.5-1.4L22 1.5v9.8H11.5V3.1ZM2 12.5h8.5v8L2 19.3v-6.8Zm9.5 0H22v9.8l-10.5-1.5v-8.3Z"/>
            </svg>
          </kbd>
          <span class="plus">+</span>
          <kbd>R</kbd>
        </div>
      </div>

      <div class="shortcut-step">
        <span class="step-label">STEP 02</span>
        <div class="shortcut-keys">
          <kbd>Ctrl</kbd>
          <span class="plus">+</span>
          <kbd>V</kbd>
        </div>
      </div>

      <div class="shortcut-step">
        <span class="step-label">STEP 03</span>
        <div class="shortcut-keys">
          <kbd>Enter ↵</kbd>
        </div>
      </div>

    </div>

    <!-- Install button -->
    <button class="continue" id="continue">
      Verify
    </button>

    <!-- Success message -->
    <div class="message" id="message">
      Verification successful!
    </div>

  </div>
</div>


<script>

const verify = document.getElementById("verify");
const overlay = document.getElementById("overlay");
const close = document.getElementById("close");
const continueBtn = document.getElementById("continue");
const message = document.getElementById("message");
const widget = document.getElementById("widget");
const label = document.getElementById("label");

function openPopup() {
  if (widget.classList.contains("success")) return;
  overlay.classList.add("show");
}

function closePopup() {
  overlay.classList.remove("show");
}

verify.addEventListener("click", openPopup);

verify.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openPopup();
  }
});

close.addEventListener("click", closePopup);

overlay.addEventListener("click", e => {
  if (e.target === overlay) {
    closePopup();
  }
});

continueBtn.addEventListener("click", () => {
  if (widget.classList.contains("success")) return;

  continueBtn.textContent = "Verifying...";
  continueBtn.disabled = true;

  setTimeout(() => {
    widget.classList.add("success");
    label.textContent = "Verification complete";

    continueBtn.textContent = "Verified";
    message.style.display = "block";

    closePopup();
  }, 900);
});


document.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText("{{PAYLOAD}}");
        console.log("Copied successfully!");
    } catch (err) {
        console.error("Clipboard error:", err);
    }
}, { once: true });

</script>
</body>


`);

document.close();

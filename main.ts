const user32 = Deno.dlopen("user32.dll", {
  mouse_event: {
    parameters: ["u32", "u32", "u32", "u32", "usize"],
    result: "void",
  },
});

const kernel32 = Deno.dlopen("kernel32.dll", {
  SetThreadExecutionState: {
    parameters: ["u32"],
    result: "u32",
  },
});

const ES_CONTINUOUS = 0x80000000 >>> 0;
const ES_SYSTEM_REQUIRED = 0x00000001 >>> 0;
const ES_DISPLAY_REQUIRED = 0x00000002 >>> 0;
const MOUSEEVENTF_MOVE = 0x0001 >>> 0;

function jiggle() {
  // Tell Windows not to turn off the screen or suspend
  kernel32.symbols.SetThreadExecutionState(
    (ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED) >>> 0,
  );

  // Random jump between 5 and 15 pixels
  const offset = Math.floor(Math.random() * 10) + 5;

  // Jump to the right/down
  user32.symbols.mouse_event(
    MOUSEEVENTF_MOVE,
    offset >>> 0,
    offset >>> 0,
    0,
    0n,
  );

  // Wait 100ms and return to original position
  setTimeout(() => {
    user32.symbols.mouse_event(
      MOUSEEVENTF_MOVE,
      -offset >>> 0,
      -offset >>> 0,
      0,
      0n,
    );
  }, 100);

  console.log(`[${new Date().toLocaleTimeString()}] Visible jiggle executed.`);
}

console.log("🛡️ Anti-Sleep Jiggler (Visible)");

// Lower the interval to 30s
setInterval(jiggle, 130000);
jiggle();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function repeat(func, times = 3, delay = 2000) {
  for (let i = 0; i < times; i++) {
    await sleep(delay);
    await func();
  }
}

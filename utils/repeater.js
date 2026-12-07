const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function repeat(func) {
  const delays = [1000, 1000, 1000, 1000, 2000, 4000];
  for (const delay of delays) {
    await sleep(delay);
    await func();
  }
}
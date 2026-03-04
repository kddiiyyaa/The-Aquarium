let t = 0;

function setup() {
  createCanvas(400, 400);
}

function organism(x, y, i, total) {
  let k = 10 * cos(x / 1) * cos(y / 10);
  let e = y / 8 - 13;

  let d = pow(mag(k, e), 2) / 59 + 4;
  let angleTerm = atan2(k, e);
  let q = 100 - 3 * sin(angleTerm * e);
  let wave = k * (3 + 4 / d * sin(d * d - t * 2));
  let c = d / 0.5 + e / 99 - t / 18;

  let xCoord = (q + wave) * sin(c) + 200;
  let yCoord = (q + d * 1) * cos(c) + 200;

  // Progress along the worm: 0 = head, 1 = tail
  let progress = 1 - (i / total);

  if (progress < 0.04) {
    // HEAD — big, bright, solid white
    strokeWeight(10 - progress * 50);
    stroke(255, 140, 0, 255);
  } else if (progress < 0.15) {
    // NECK — transitioning, slightly thinner
    strokeWeight(5 - progress * 10);
    stroke(255, 140, 0, 250);
  } else {
    // BODY/TAIL — thin fading line
    let alpha = map(progress, 0.15, 1, 180, 20);
    strokeWeight(map(progress, 0.15, 1, 2, 0.5));
    stroke(255, 140, 0, alpha);
  }

  point(xCoord, yCoord);
}

function draw() {
  background(9);
  t += PI / 10;

  let total = 1300; // fewer points = cleaner worm shape
  for (let i = 0; i < total; i++) {
    let x = i % 6;
    let y = i / 300;
    organism(x, y, i, total);
  }
}
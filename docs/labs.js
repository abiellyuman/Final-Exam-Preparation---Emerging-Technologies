const number = (value, digits = 2) => value.toFixed(digits).replace(/^-0(?=\.0+$)/, "0");

export const labs = [
  {
    chapter: 6,
    page: 5,
    tab: "Accelerometer",
    title: "Turn spring displacement into acceleration",
    intro: "Imagine a tiny mass attached to a spring. When the sensor accelerates, the mass shifts. The spring's displacement lets the sensor estimate acceleration along one axis.",
    formula: "aₓ = (k/m)x",
    variables: [["aₓ", "Acceleration along the measured axis, in m/s²"], ["k", "Spring stiffness, in N/m"], ["m", "Proof mass, in kg"], ["x", "Displacement, in meters"]],
    controls: [
      ["x", "Displacement", 0, 5, .1, 2, "mm"],
      ["k", "Spring stiffness", 5, 40, 1, 20, "N/m"],
      ["m", "Proof mass", 10, 50, 1, 20, "g"],
    ],
    evaluate: ({x, k, m}) => {
      const massKg = m / 1000;
      const acceleration = displacementMm => k * (displacementMm / 1000) / massKg;
      return {
        headline: `${number(acceleration(x))} m/s²`,
        caption: "For the same mass and spring, doubling displacement doubles the acceleration estimate. The calculation converts millimeters and grams to SI units.",
        chart: {min: 0, max: 5, xLabel: "Displacement (mm)", yLabel: "Acceleration (m/s²)", value: acceleration, selected: x},
      };
    },
  },
  {
    chapter: 6,
    page: 17,
    tab: "Atom interferometer",
    title: "Read an interference fringe",
    intro: "An atom interferometer recombines two parts of an atom wave. Their phase difference changes how likely an atom is to end up in the measured state.",
    formula: "Pₑ = ½[1 + cos(Δφ)]",
    variables: [["Pₑ", "Probability of measuring the chosen output state"], ["Δφ", "Phase difference between the two paths"]],
    controls: [["phase", "Phase difference", 0, 360, 1, 90, "°"]],
    evaluate: ({phase}) => {
      const probability = angle => 50 * (1 + Math.cos(angle * Math.PI / 180));
      return {
        headline: `${number(probability(phase), 1)}% probability`,
        caption: "At 0° the waves reinforce, at 180° they cancel in this output, and at 360° the pattern repeats. Degrees are converted to radians for the cosine.",
        chart: {min: 0, max: 360, xLabel: "Phase difference (°)", yLabel: "Probability (%)", value: probability, selected: phase},
      };
    },
  },
  {
    chapter: 7,
    page: 11,
    tab: "Autonomy rewards",
    title: "See how an autonomous policy values future rewards",
    intro: "A policy is a rule for choosing an action from an observation. The slide's reinforcement-learning objective favors policies with larger expected discounted returns. Try the return for a single example sequence.",
    formula: "G = r₀ + γr₁ + γ²r₂",
    variables: [["rₜ", "Reward at step t. This example uses 2, −1, then 5."], ["γ", "Discount factor. Values closer to 1 count later rewards more."], ["G", "Discounted return for this sequence"]],
    controls: [["discount", "Discount factor", 0, 1, .01, .9, ""]],
    evaluate: ({discount}) => {
      const reward = factor => 2 - factor + 5 * factor ** 2;
      return {
        headline: `${number(reward(discount))} total return`,
        caption: "At γ = 0, only the immediate reward counts. At γ = 1, all three rewards count at face value. This curve is for the example rewards above.",
        chart: {min: 0, max: 1, xLabel: "Discount factor (γ)", yLabel: "Discounted return", value: reward, selected: discount},
      };
    },
  },
  {
    chapter: 8,
    page: 15,
    tab: "Euler simulation",
    title: "Advance a simulation by one step",
    intro: "A simulator needs to move from the current state to the next. Forward Euler estimates the change by multiplying the current rate of change by the time step. Here, speed is the state and acceleration is its rate of change.",
    formula: "x[k+1] ≈ x[k] + Δt · f(x[k], u[k], t[k])",
    variables: [["x", "State, here speed in m/s"], ["Δt", "Time step, in seconds"], ["f", "Rate of change, here acceleration in m/s²"], ["u", "Control input used by the model"], ["t", "Current simulation time"]],
    controls: [
      ["time", "Time step", .1, 2, .1, .5, "s"],
      ["speed", "Starting speed", 5, 30, 1, 10, "m/s"],
      ["acceleration", "Acceleration", -2, 5, .5, 2, "m/s²"],
    ],
    evaluate: ({time, speed, acceleration}) => {
      const nextSpeed = step => speed + acceleration * step;
      return {
        headline: `${number(nextSpeed(time))} m/s next speed`,
        caption: "This example holds acceleration constant through the step. For a rate that changes during a step, smaller steps often improve the approximation.",
        chart: {min: 0, max: 2, xLabel: "Time step (s)", yLabel: "Next speed (m/s)", value: nextSpeed, selected: time},
      };
    },
  },
  {
    chapter: 9,
    page: 11,
    tab: "Navigation error",
    title: "Break down total system error",
    intro: "The aircraft may stray from its intended path because the defined path is wrong, the aircraft does not follow it precisely, or the estimated position is off. Use the same sign convention for all three terms: positive to the right of the desired path and negative to the left.",
    formula: "TSE = PDE + FTE + NSE",
    variables: [["PDE", "Path definition error"], ["FTE", "Flight technical error"], ["NSE", "Navigation system error"], ["TSE", "Total system error, here in nautical miles (NM)"]],
    controls: [
      ["pde", "PDE", -1, 1, .05, .15, "NM"],
      ["fte", "FTE", -1, 1, .05, .35, "NM"],
      ["nse", "NSE", -1, 1, .05, -.1, "NM"],
    ],
    evaluate: ({pde, fte, nse}) => {
      const sum = pde + fte + nse;
      return {
        headline: `${number(sum)} NM total error`,
        caption: "RNAV 1 and RNP 1 illustrate a ±1 NM accuracy band for at least 95% of flight time. RNP also requires onboard performance monitoring and alerting. One instant cannot establish performance over time.",
        chart: {min: -1, max: 1, xLabel: "Navigation system error (NM)", yLabel: "Total error (NM)", value: navigation => pde + fte + navigation, selected: nse, band: [-1, 1]},
      };
    },
  },
  {
    chapter: 9,
    page: 28,
    tab: "Route network",
    title: "Compare an air-route network before and after optimization",
    intro: "The slide compares a baseline network with a proposed redesign. Select a measure to see how better results on one measure can come with a trade-off on another.",
    controls: [],
    metrics: [
      {label: "Accumulated distance", before: 1342192, after: 1141518, units: "km", note: "Total flown distance decreased. The slide reports about a 14.9% reduction."},
      {label: "Routes", before: 98, after: 88, units: "routes", note: "The optimized network uses fewer routes in this example."},
      {label: "Flights", before: 1327, after: 1125, units: "flights", note: "The slide reports fewer total flights in the optimized network."},
      {label: "Average shortest path", before: 2.113, after: 2.214, units: "links", note: "The average shortest route across the network uses slightly more links, even though total flown distance decreases."},
    ],
    evaluate: ({metric = 0}) => {
      const {label, before, after, units, note} = labs[5].metrics[metric];
      const pretty = value => value.toLocaleString("en-US", {maximumFractionDigits: 3});
      return {
        headline: `${pretty(before)} → ${pretty(after)} ${units}`,
        caption: note,
        chart: {bars: [before, after], yLabel: `${label} (${units})`},
      };
    },
  },
];

const palette = {
  text: "#b8c5cf",
  grid: "#394651",
  line: "#d8f876",
  secondary: "#9bcaff",
};

export function drawChart(canvas, chart) {
  const width = Math.round(canvas.getBoundingClientRect().width);
  const height = Math.round(canvas.getBoundingClientRect().height);
  if (!width || !height) return;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  const left = 58;
  const top = 25;
  const right = width - 12;
  const bottom = height - 44;
  const bars = Boolean(chart.bars);
  const samples = bars ? chart.bars : Array.from({length: 101}, (_, index) => chart.value(chart.min + (chart.max - chart.min) * index / 100));
  const low = Math.min(0, ...samples, chart.band?.[0] ?? 0);
  const high = Math.max(1e-6, ...samples, chart.band?.[1] ?? 0);
  const span = high - low;
  const floor = low < 0 ? low - span * .08 : 0;
  const ceiling = high + span * (bars ? .16 : .1);
  const x = value => left + (value - chart.min) / (chart.max - chart.min) * (right - left);
  const y = value => bottom - (value - floor) / (ceiling - floor) * (bottom - top);

  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = palette.text;
  ctx.fillText(chart.yLabel, left, 12, right - left);
  if (chart.band) {
    ctx.fillStyle = "#294435";
    ctx.fillRect(left, y(chart.band[1]), right - left, y(chart.band[0]) - y(chart.band[1]));
  }

  ctx.textAlign = "right";
  for (let tick = 0; tick <= 4; tick++) {
    const value = floor + (ceiling - floor) * tick / 4;
    const position = y(value);
    ctx.strokeStyle = palette.grid;
    ctx.beginPath();
    ctx.moveTo(left, position);
    ctx.lineTo(right, position);
    ctx.stroke();
    ctx.fillStyle = palette.text;
    ctx.fillText(new Intl.NumberFormat("en", {notation: bars ? "compact" : "standard", maximumFractionDigits: 2}).format(value), left - 7, position + 4);
  }

  ctx.textAlign = "center";
  if (bars) {
    const zone = (right - left) / 2;
    chart.bars.forEach((value, index) => {
      const midpoint = left + zone * (index + .5);
      const barWidth = Math.min(80, zone * .55);
      ctx.fillStyle = index === 0 ? palette.secondary : palette.line;
      ctx.fillRect(midpoint - barWidth / 2, y(value), barWidth, bottom - y(value));
      ctx.fillStyle = palette.text;
      ctx.fillText(index === 0 ? "Baseline" : "Optimized", midpoint, bottom + 18);
    });
    return;
  }

  for (let tick = 0; tick <= 4; tick++) {
    const value = chart.min + (chart.max - chart.min) * tick / 4;
    ctx.fillStyle = palette.text;
    ctx.fillText(String(Number(value.toFixed(2))), x(value), bottom + 15);
  }
  ctx.fillText(chart.xLabel, (left + right) / 2, height - 6, right - left);

  ctx.strokeStyle = palette.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  samples.forEach((value, index) => {
    const position = left + (right - left) * index / (samples.length - 1);
    if (index === 0) ctx.moveTo(position, y(value));
    else ctx.lineTo(position, y(value));
  });
  ctx.stroke();

  const markerX = x(chart.selected);
  const markerY = y(chart.value(chart.selected));
  ctx.fillStyle = palette.line;
  ctx.beginPath();
  ctx.arc(markerX, markerY, 4.5, 0, 2 * Math.PI);
  ctx.fill();
}

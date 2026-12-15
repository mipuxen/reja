// home: 4 ta agent kursori sahifani parallel quradi
(function () {
  const home = document.getElementById("home");
  if (!home || !home.classList.contains("active")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = [
    ".upper_1",
    ".upper_2",
    ".upper_3",
    ".upper_right",
    ".bottom_text",
    ".bottom_text2",
    ".container",
  ]
    .flatMap((sel) => [...home.querySelectorAll(sel)])
    .concat([...home.querySelectorAll(".upper_middle > div:not(.upper_left):not(.upper_right)")]);
  targets.forEach((el) => el.classList.add("build_hidden"));

  const layer = document.createElement("div");
  layer.className = "agent_layer";
  document.body.appendChild(layer);

  const status = document.createElement("div");
  status.className = "agent_status";
  status.innerHTML = '<span class="agent_dot"></span><span class="agent_task"></span><b>0%</b>';
  document.body.appendChild(status);

  const AGENTS = 4;
  const MOVE = 170;
  const DRAW = 230;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function makeAgent(i) {
    const name = "AGENT·0" + (i + 1);
    const cursor = document.createElement("div");
    cursor.className = "agent_cursor";
    cursor.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1l5.5 13 1.8-5.2L13.5 7z" fill="#2b2b2b" stroke="#fff" stroke-width="1"/></svg><span>' +
      name +
      "</span>";
    const box = document.createElement("div");
    box.className = "agent_box";
    box.innerHTML = '<i></i><i></i><i></i><i></i><span class="agent_size"></span>';
    const lineX = document.createElement("div");
    lineX.className = "agent_line agent_line_x";
    const lineY = document.createElement("div");
    lineY.className = "agent_line agent_line_y";
    layer.append(box, lineX, lineY, cursor);
    const x = window.innerWidth * (0.3 + i * 0.15);
    const y = window.scrollY + window.innerHeight * 0.6;
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    return { name, cursor, box, lineX, lineY, x, y };
  }

  function moveTo(agent, x, y, ms) {
    const anim = agent.cursor.animate(
      [{ transform: `translate(${agent.x}px, ${agent.y}px)` }, { transform: `translate(${x}px, ${y}px)` }],
      { duration: ms, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
    );
    agent.x = x;
    agent.y = y;
    return anim.finished;
  }

  function label(el) {
    const cls = [...el.classList].filter((c) => !c.startsWith("build")).join(".");
    return "<" + el.tagName.toLowerCase() + (cls ? "." + cls : "") + ">";
  }

  let done = 0;
  function report(agent, el) {
    status.querySelector(".agent_task").textContent = agent.name + " › WRITING " + label(el);
    status.querySelector("b").textContent = Math.round((done / targets.length) * 100) + "%";
  }

  async function build(agent, el) {
    const r = el.getBoundingClientRect();
    const left = r.left + window.scrollX;
    const top = r.top + window.scrollY;
    const { box, lineX, lineY } = agent;
    report(agent, el);

    await moveTo(agent, left, top, MOVE);
    box.style.cssText = `left:${left}px;top:${top}px;width:0;height:0;opacity:1`;
    lineX.style.cssText = `top:${top}px;opacity:1`;
    lineY.style.cssText = `left:${left}px;opacity:1`;
    box.querySelector(".agent_size").textContent = Math.round(r.width) + " × " + Math.round(r.height);
    box.animate([{ width: "0px", height: "0px" }, { width: r.width + "px", height: r.height + "px" }], {
      duration: DRAW,
      easing: "cubic-bezier(.4,0,.2,1)",
      fill: "forwards",
    });
    await moveTo(agent, left + r.width, top + r.height, DRAW);

    el.classList.remove("build_hidden");
    el.classList.add("build_in", "build_pop_soft");
    done++;
    report(agent, el);
    box.style.opacity = 0;
    lineX.style.opacity = 0;
    lineY.style.opacity = 0;
  }

  async function worker(agent, queue, delay) {
    await sleep(delay);
    while (queue.length) await build(agent, queue.shift());
  }

  async function run() {
    layer.style.height = document.documentElement.scrollHeight + "px";
    const agents = Array.from({ length: AGENTS }, (_, i) => makeAgent(i));
    const queue = targets.slice();
    await Promise.all(agents.map((a, i) => worker(a, queue, i * 60)));
    status.querySelector(".agent_task").textContent = "DONE";
    status.querySelector("b").textContent = "100%";
    await Promise.all(agents.map((a, i) => moveTo(a, a.x + 80 + i * 30, a.y - 120, 300)));
    layer.classList.add("agent_out");
    status.classList.add("agent_out");
    await sleep(500);
    layer.remove();
    status.remove();
    document.dispatchEvent(new Event("agents:done"));
  }

  window.addEventListener("load", () => setTimeout(run, 150));
})();

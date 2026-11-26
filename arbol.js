const diagram = document.querySelector("#arbol");
const { plans } = globalThis.HTA;
const tasks = new Map(globalThis.HTA.tasks.map(([id, title]) => [
  id, { id, title, children: [] }
]));

for (const task of tasks.values()) {
  if (task.id === "0") continue;
  const parts = task.id.split(".");
  const parentId = parts.length > 1 ? parts.slice(0, -1).join(".") : "0";
  tasks.get(parentId).children.push(task);
}

const padding = 22;
const gap = 14;
const heights = [];
const rowTops = [];
const root = tasks.get("0");

function makeBoxes(task, depth) {
  const box = document.createElement("div");
  box.className = "tarea";
  box.dataset.taskId = task.id;
  const title = document.createElement("span");
  const number = document.createElement("strong");
  title.textContent = task.title;
  number.textContent = task.id;
  box.append(title, number);
  if (depth === 0) box.classList.add("raiz");
  if (!task.children.length) box.classList.add("final");

  task.depth = depth;
  task.box = box;
  task.boxWidth = depth === 0 ? 226 : depth === 1 ? 184 : 153;
  box.style.width = task.boxWidth + "px";
  diagram.append(box);

  const steps = plans[task.id];
  if (task.children.length && steps?.length) {
    const note = document.createElement("div");
    note.className = "plan";
    note.dataset.planId = task.id;
    const heading = document.createElement("strong");
    heading.textContent = "Plan " + task.id;
    note.append(heading);
    for (const step of steps) {
      const paragraph = document.createElement("p");
      paragraph.textContent = step;
      note.append(paragraph);
    }
    task.planWidth = depth === 0 ? 322 : 242;
    note.style.width = task.planWidth + "px";
    task.plan = note;
    diagram.append(note);
  }
  task.children.forEach(child => makeBoxes(child, depth + 1));
}

function measure(task) {
  const planHeight = task.plan ? task.plan.offsetHeight + 8 : 0;
  const totalHeight = task.box.offsetHeight + planHeight;
  heights[task.depth] = Math.max(heights[task.depth] || 0, totalHeight);
  const childrenWidths = task.children.map(measure);
  task.childrenWidth = childrenWidths.reduce((sum, width) => sum + width, 0)
    + Math.max(0, task.children.length - 1) * gap;
  const planSpace = task.plan ? 2 * (task.planWidth + 16) : 0;
  task.width = Math.max(task.boxWidth, task.childrenWidth, planSpace);
  return task.width;
}

function line(x, y, length, direction) {
  if (length <= 0) return;
  const segment = document.createElement("div");
  segment.className = "linea " + direction;
  segment.setAttribute("aria-hidden", "true");
  segment.style.left = x + "px";
  segment.style.top = y + "px";
  segment.style[direction === "vertical" ? "height" : "width"] = length + "px";
  diagram.append(segment);
}

function place(task, left, centerOverride) {
  const x = Math.round(centerOverride ?? left + task.width / 2);
  const y = rowTops[task.depth];
  task.box.style.left = x - task.boxWidth / 2 + "px";
  task.box.style.top = y + "px";
  if (!task.children.length) return x;
  if (task.plan) {
    task.plan.style.left = x + 10 + "px";
    task.plan.style.top = y + task.box.offsetHeight + 8 + "px";
  }

  let nextLeft = left + (task.width - task.childrenWidth) / 2;
  const centers = task.children.map((child, index) => {
    let childCenter;
    if (task === root && task.children.length === 2) {
      const inset = Math.max(child.boxWidth / 2 + 25, (child.planWidth || 0) / 2 + 25);
      childCenter = index === 0 ? nextLeft + child.width - inset : nextLeft + inset;
    }
    const center = place(child, nextLeft, childCenter);
    nextLeft += child.width + gap;
    return center;
  });
  const childTop = rowTops[task.depth + 1];
  const joint = childTop - 23;
  const from = Math.min(x, ...centers);
  const to = Math.max(x, ...centers);
  const boxBottom = y + task.box.offsetHeight;
  line(x, boxBottom, joint - boxBottom, "vertical");
  line(from, joint, to - from + 1, "horizontal");
  centers.forEach(center => line(center, joint, childTop - joint, "vertical"));
  return x;
}

makeBoxes(root, 0);
measure(root);
rowTops[0] = padding;
for (let level = 1; level < heights.length; level += 1) {
  rowTops[level] = rowTops[level - 1] + heights[level - 1] + 49;
}
diagram.style.width = root.width + 2 * padding + "px";
diagram.style.height = rowTops.at(-1) + heights.at(-1) + padding + "px";

const rootCenter = root.children.length === 2
  ? padding + (root.width - root.childrenWidth) / 2 + root.children[0].width + gap / 2
  : padding + root.width / 2;
place(root, padding, rootCenter);

requestAnimationFrame(() => {
  window.scrollTo(Math.max(0, rootCenter - window.innerWidth / 2), 0);
});

const questions = [
  {type:'实验设计', title:'如何区分处理效应与批次效应？', body:'一组细胞接受候选分子处理，另一组作为对照。如果两组分别在不同日期完成测序，应如何调整实验设计，以更可靠地估计处理效应？', answer:'在每个批次中同时安排处理组与对照组，随机分配样本，并设置生物学重复。分析时纳入批次因素。若处理条件与批次完全重合，仅靠统计校正无法可靠区分两者。'},
  {type:'数据推理', title:'平均响应提高，能说明每个细胞都发生了变化吗？', body:'处理后，细胞群中某基因的平均表达量升高。请提出两种可能解释，并说明可以怎样利用单细胞数据进一步分析。', answer:'可能是同类细胞中的表达水平升高，也可能是高表达细胞亚群的占比增加。可以比较各亚群的比例，并在同一细胞类型内比较表达分布，同时考虑样本重复和测序深度。'},
  {type:'动力学分析', title:'从半衰期推算剩余浓度', body:'某物质遵循一级衰减规律，半衰期为 2 小时，初始浓度为 80 μmol/L。在条件保持稳定的情况下，6 小时后的浓度是多少？', answer:'6 小时对应 3 个半衰期。浓度为 80 × (1/2)³ = 10 μmol/L。该结果依赖一级衰减假设及衰减速率保持稳定的条件。'}
];
function showQuestion(index) {
  const question = questions[index];
  for (const key of ['type','title','body','answer']) {
    document.querySelector('#question-' + key).textContent = question[key];
  }
  document.querySelector('#answer').open = false;
  document.querySelectorAll('[data-question]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.question) === index)));
}
document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => showQuestion(Number(button.dataset.question))));
showQuestion(0);
const baseline = [55, 43, 63];
const scenarios = [baseline, [76, 37, 72], [42, 68, 51]];
function showExperiment(index) {
  document.querySelector('#bars').innerHTML = scenarios[index].map((value, i) => `<div class="metric" aria-label="读数 ${i+1}，对照 ${baseline[i]}，候选 ${value}"><span>表达读数 ${i+1}</span><span class="tracks" aria-hidden="true"><i style="width:${baseline[i]}%"></i><i style="width:${value}%"></i></span><strong>${value}</strong></div>`).join('');
}
document.querySelector('#condition').addEventListener('change', event => showExperiment(Number(event.target.value)));
showExperiment(0);
const canvas = document.querySelector('#science');
const context = canvas.getContext('2d');
function drawScience() {
  const {width, height} = canvas.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);
  const scale = Math.min(width, height) * .32;
  const centerX = width * .55;
  const centerY = height * .47;
  for (let band = 0; band < 65; band++) {
    const latitude = band / 64 * Math.PI;
    context.beginPath();
    for (let step = 0; step <= 240; step++) {
      const longitude = step / 240 * Math.PI * 2;
      const radius = scale * (1 + .20 * Math.sin(longitude * 3 + latitude * 2));
      const x = radius * Math.sin(latitude) * Math.cos(longitude);
      const y = radius * Math.cos(latitude);
      const z = radius * Math.sin(latitude) * Math.sin(longitude);
      const screenX = centerX + x * .86 + z * .4;
      const screenY = centerY + y * .88 - x * .25 + z * .25;
      if (step === 0) context.moveTo(screenX, screenY);
      else context.lineTo(screenX, screenY);
    }
    context.strokeStyle = band > 35 && band < 41 ? '#9856f588' : '#348fdf88';
    context.lineWidth = .8;
    context.stroke();
  }
}
if (context) new ResizeObserver(drawScience).observe(canvas);

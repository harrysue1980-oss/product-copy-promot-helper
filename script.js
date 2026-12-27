const form = document.getElementById('prompt-form');
const output = document.getElementById('prompt-output');
const copyButton = document.getElementById('copy-button');
const clearButton = document.getElementById('clear-button');
const status = document.getElementById('status');

clearButton.addEventListener('click', () => {
  form.reset();
  output.value = '';
  copyButton.disabled = true;
  status.textContent = '';
});

form.addEventListener('invalid', () => {
  output.value = '';
  copyButton.disabled = true;
  status.textContent = '请把商品名称、商品特点和目标顾客都填写完整。';
}, true);

form.addEventListener('submit', event => {
  event.preventDefault();

  const productName = document.getElementById('product-name').value.trim();
  const features = document.getElementById('features').value.trim();
  const customers = document.getElementById('customers').value.trim();

  if (!productName || !features || !customers) {
    status.textContent = '请把商品名称、商品特点和目标顾客都填写完整。';
    return;
  }

  output.value = `请根据我提供的真实商品信息，撰写适合目标顾客阅读的商品文案。\n\n商品名称：${productName}\n\n已经确认的商品特点：\n${features}\n\n目标顾客：\n${customers}\n\n请遵守以下要求：\n1. 只能根据我填写的信息撰写商品文案。\n2. 不要编造、猜测或夸大商品特点、效果、材料、数据或承诺。\n3. 如果信息不足，请指出缺少哪些信息，不要自行补充。\n4. 文案生成后必须由人工核对，确认内容真实、合适后才能使用。`;
  copyButton.disabled = false;
  status.textContent = '提示词已生成，可以复制使用。';
});

copyButton.addEventListener('click', async () => {
  if (!output.value) return;

  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = '已复制，可以粘贴到 AI 聊天工具里。';
  } catch {
    output.focus();
    output.select();
    status.textContent = '自动复制没有成功，请按 Ctrl+C（苹果电脑按 Command+C）复制选中的文字。';
  }
});

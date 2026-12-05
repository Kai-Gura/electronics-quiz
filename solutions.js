function openQuestionImage(src, description) {
  const image = $('zoomImg');
  image.src = src;
  image.alt = description;
  image.style.width = '100%';
  $('zoom').hidden = false;
}

function solutionImageGallery(images) {
  const gallery = el('div', '');
  gallery.className = 'solution-gallery';
  images.forEach((src, index) => {
    const description = images.length === 1 ? '原始試題圖' : `原始試題圖 ${index + 1}`;
    const button = el('button', '');
    button.type = 'button';
    button.setAttribute('aria-label', '放大' + description);
    const image = el('img', '');
    image.alt = description;
    image.loading = 'lazy';
    image.src = src;
    button.onclick = () => openQuestionImage(src, description);
    button.append(image);
    gallery.append(button);
  });
  return gallery;
}

function solutionDetails(question) {
  const details = el('details', '');
  details.className = 'solution-details';
  const summary = el('summary', '查看詳解');
  const modes = el('div', '');
  modes.className = 'solution-modes';
  modes.setAttribute('role', 'group');
  modes.setAttribute('aria-label', '詳解模式');
  const general = el('button', '一般詳解');
  const guided = el('button', '一步步教學');
  general.type = guided.type = 'button';
  const images = question.images || [];
  const pictures = el('button', '例題圖片');
  pictures.type = 'button';
  const content = el('div', '');
  content.className = 'solution-content';
  content.setAttribute('aria-live', 'polite');

  function showMode(mode) {
    general.setAttribute('aria-pressed', String(mode === 'general'));
    guided.setAttribute('aria-pressed', String(mode === 'guided'));
    pictures.setAttribute('aria-pressed', String(mode === 'pictures'));
    content.replaceChildren();
    if (mode === 'pictures') {
      content.append(solutionImageGallery(images));
      return;
    }

    const sections = question.solution?.[mode];
    const usable = Array.isArray(sections) && sections.filter(section =>
      typeof section?.title === 'string' && typeof section.text === 'string' && section.text.trim());
    if (usable?.length) {
      for (const section of usable) {
        content.append(el('h4', section.title), el('p', section.text));
      }
      if (mode === 'guided' && images.length) {
        const reference = el('details', '');
        reference.className = 'solution-reference';
        reference.append(el('summary', '對照例題圖片'), solutionImageGallery(images));
        content.children[1].after(reference);
      }
    } else if (mode === 'general' && typeof question.explanation === 'string' && question.explanation.trim()) {
      content.append(el('p', question.explanation));
    } else {
      content.append(el('p', '詳解待補'));
    }
    if (mode === 'general' && !usable?.length && question.mnemonic) {
      content.append(el('p', question.mnemonic));
    }
  }

  general.onclick = () => showMode('general');
  guided.onclick = () => showMode('guided');
  pictures.onclick = () => showMode('pictures');
  modes.append(general, guided);
  if (images.length) modes.append(pictures);
  details.append(summary, modes, content, el('small', '答案來源：' + question.source));
  showMode('general');
  return details;
}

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
  const content = el('div', '');
  content.className = 'solution-content';
  content.setAttribute('aria-live', 'polite');

  function showMode(mode) {
    general.setAttribute('aria-pressed', String(mode === 'general'));
    guided.setAttribute('aria-pressed', String(mode === 'guided'));
    content.replaceChildren();
    const sections = question.solution?.[mode];
    const usable = Array.isArray(sections) && sections.filter(section =>
      typeof section?.title === 'string' && typeof section.text === 'string' && section.text.trim());
    if (usable?.length) {
      for (const section of usable) {
        content.append(el('h4', section.title), el('p', section.text));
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
  modes.append(general, guided);
  details.append(summary, modes, content, el('small', '答案來源：' + question.source));
  showMode('general');
  return details;
}

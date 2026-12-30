export const downloadDocument = (title, content, format = 'txt') => {
  if (format === 'print') {
    window.print();
    return;
  }
  
  const element = document.createElement('a');
  const file = new Blob([content], { type: 'text/plain;charset=utf-8' });
  element.href = URL.createObjectURL(file);
  element.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${format}`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

/* The master loads same-origin sections in auto-sized iframes. Pin that frame
   to the real viewport while its native dialog owns focus and keyboard input. */
(() => {
  window.cnvOpenSectionDialog = function (dialog, trigger, cleanup) {
    const frame = window.frameElement;
    const host = frame ? window.parent : window;
    const root = host.document.documentElement;
    const oldOverflow = root.style.overflow;
    const scroll = [host.scrollX, host.scrollY];
    const resetStyle = [];
    const inertSiblings = [];
    let placeholder;
    if (frame) {
      placeholder = host.document.createElement('div');
      placeholder.style.height = frame.getBoundingClientRect().height + 'px';
      frame.before(placeholder);
      const styles = {position: 'fixed', inset: '0', width: '100%', height: '100dvh', 'min-height': '0', 'z-index': '2147483646'};
      for (const [property, value] of Object.entries(styles)) {
        resetStyle.push([property,frame.style.getPropertyValue(property),frame.style.getPropertyPriority(property)]);
        frame.style.setProperty(property, value, 'important');
      }
      // The host sizing observer may write the inline height during the dialog.
      const sheet = host.document.createElement('style');
      sheet.textContent = 'iframe[data-cnv-immersive]{height:100dvh!important}';
      host.document.head.append(sheet);
      frame.setAttribute('data-cnv-immersive','');
      resetStyle.push(['sheet',sheet]);
      for (let node = frame; node.parentElement && node !== host.document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert) { sibling.inert = true; inertSiblings.push(sibling); }
        }
      }
    }
    root.style.overflow = 'hidden';
    dialog.showModal();
    const hidden = (event) => {
      if (event.source === window.parent && event.origin === location.origin && event.data?.type === 'cnv:section-hidden' && dialog.open) dialog.close();
    };
    window.addEventListener('message', hidden);
    dialog.addEventListener('close', () => {
      window.removeEventListener('message', hidden);
      cleanup();
      if (frame) {
        frame.removeAttribute('data-cnv-immersive');
        for (const [property, value, priority] of resetStyle) {
          if (property === 'sheet') value.remove();
          else if (value) frame.style.setProperty(property,value,priority);
          else frame.style.removeProperty(property);
        }
        inertSiblings.forEach(node => { node.inert = false; });
        placeholder.remove();
      }
      root.style.overflow = oldOverflow;
      trigger.focus({preventScroll:true});
      host.scrollTo({left:scroll[0], top:scroll[1], behavior:'instant'});
    }, {once:true});
  };
})();

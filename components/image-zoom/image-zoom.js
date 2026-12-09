((Drupal, once) => {
  Drupal.behaviors.imageZoom = {
    attach(context) {
      once('image-zoom', '[data-image-zoom]', context).forEach((el) => {
        const source = el.querySelector('.zoom-media');
        const btn = el.querySelector('.zoom-fs-btn');
        const dialog = el.querySelector('.zoom-lightbox');
        const target = dialog?.querySelector('.zoom-lb-media');
        const close = dialog?.querySelector('.zoom-close');

        if (!source || !dialog || !target) return;

        const open = () => {
          const clone = source.cloneNode(true);
          target.replaceChildren(...clone.childNodes);
          dialog.showModal();
        };

        btn?.addEventListener('click', open);
        source.addEventListener('click', open);

        close?.addEventListener('click', () => dialog.close());

        dialog.addEventListener('click', (e) => {
          if (e.target === dialog) dialog.close();
        });

        target.addEventListener('click', () => dialog.close());

        dialog.addEventListener('close', () => {
          target.replaceChildren();
        });
      });
    },
  };
})(Drupal, once);

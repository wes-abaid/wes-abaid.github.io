export function connectDialog(dialog: HTMLDialogElement, onOpen?: () => void) {
  let backdropPressed = false;

  // The browser targets the dialog for clicks on both the backdrop and its padding.
  const isBackdrop = (event: MouseEvent) => {
    const { left, top, right, bottom } = dialog.getBoundingClientRect();
    return event.target === dialog &&
      (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom);
  };

  dialog.addEventListener('pointerdown', (event) => {
    backdropPressed = isBackdrop(event);
  });

  dialog.addEventListener('click', (event) => {
    if (backdropPressed && isBackdrop(event)) dialog.close();
    backdropPressed = false;
  });

  const triggers = document.querySelectorAll<HTMLButtonElement>(`[aria-controls="${CSS.escape(dialog.id)}"]`);
  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      trigger.focus({ preventScroll: true });
      dialog.showModal();
      onOpen?.();
    });
  }
}

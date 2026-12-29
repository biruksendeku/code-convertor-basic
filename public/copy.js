const copyButton = document.querySelector('[data-copy-output]');
const convertedCode = document.querySelector('#converted-code');
const copyStatus = document.querySelector('[role="status"]');

if (copyButton && convertedCode && copyStatus) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(convertedCode.textContent);
      copyStatus.textContent = 'Copied to clipboard.';
    } catch {
      copyStatus.textContent = 'Copy failed. Select and copy the code manually.';
    }
  });
}

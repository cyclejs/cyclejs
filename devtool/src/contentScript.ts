function sendGraph(data: any) {
  if (typeof data === 'string') {
    chrome.runtime.sendMessage(data, () => {
      void chrome.runtime.lastError;
    });
  }
}

window.addEventListener('message', evt => {
  const data = evt.data;
  if (evt.source === window && data && data.__fromCyclejsDevTool === true) {
    sendGraph(data.data);
  }
});

document.addEventListener('CyclejsDevToolEvent', evt => {
  sendGraph((evt as CustomEvent).detail);
});

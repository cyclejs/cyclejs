const launchers = new Map<number, Set<chrome.runtime.Port>>();

chrome.runtime.onConnect.addListener(port => {
  const match = /^cyclejs:(\d+)$/.exec(port.name);
  if (!match || !port.sender || !port.sender.url ||
      port.sender.url.indexOf(chrome.runtime.getURL('')) !== 0) {
    return;
  }
  const tabId = Number(match[1]);
  const ports = launchers.get(tabId) || new Set<chrome.runtime.Port>();
  ports.add(port);
  launchers.set(tabId, ports);
  port.onDisconnect.addListener(() => {
    ports.delete(port);
    if (!ports.size) {
      launchers.delete(tabId);
    }
  });
});

chrome.runtime.onMessage.addListener((message, sender) => {
  if (typeof message === 'string' && sender.tab && sender.tab.id !== undefined &&
      (!sender.frameId || sender.frameId === 0)) {
    sendToLaunchers(sender.tab.id, {type: 'panelData', data: message});
  }
});

chrome.tabs.onUpdated.addListener((tabId, change) => {
  if (change.status === 'complete') {
    sendToLaunchers(tabId, {type: 'newDocument'});
  }
});

function sendToLaunchers(tabId: number, message: Object) {
  const ports = launchers.get(tabId);
  if (ports) {
    ports.forEach(port => port.postMessage(message));
  }
}

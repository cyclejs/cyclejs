import {ZapSpeed} from './panel/model';

export interface SessionSettings {
  zapSpeed: ZapSpeed;
}

const sessionSettings: SessionSettings = {zapSpeed: 'normal'};
const inspected = chrome.devtools.inspectedWindow;
let serializer: Promise<string> | undefined;

function attach() {
  if (!serializer) {
    serializer = fetch(chrome.runtime.getURL('graphSerializer.js')).then(response => {
      if (!response.ok) {
        throw new Error('Could not load the Cycle.js graph serializer');
      }
      return response.text();
    });
  }
  serializer.then(code => {
    const settings = JSON.stringify(sessionSettings);
    inspected.eval(
      'window.CyclejsDevToolSettings = ' + settings + ';\n' +
      'if (!window.CyclejsDevTool_startGraphSerializer) {\n' + code + '\n} ' +
      'else if (window.Cyclejs && window.Cyclejs.sinks) {' +
      'window.CyclejsDevTool_startGraphSerializer(window.Cyclejs.sinks); }',
    );
  }).catch(error => {
    serializer = undefined;
    console.error(error);
  });
}

chrome.devtools.panels.create('Cycle.js', '128.png', 'panel.html', panel => {
  let panelWindow: Window | undefined;
  let latest: string | undefined;
  function showGraph() {
    if (panelWindow && latest !== undefined) {
      panelWindow.postMessage({__fromCyclejsDevTool: true, data: latest}, '*');
    }
  }
  function connect() {
    const port = chrome.runtime.connect({name: 'cyclejs:' + inspected.tabId});
    port.onMessage.addListener(raw => {
      const message = raw as {type: string; data?: string};
      if (message.type === 'panelData') {
        latest = message.data;
        showGraph();
      } else if (message.type === 'newDocument' && panelWindow) {
        latest = '';
        showGraph();
        attach();
      }
    });
    port.onDisconnect.addListener(() => {
      void chrome.runtime.lastError;
      window.setTimeout(connect, 250);
    });
  }
  connect();
  panel.onShown.addListener(windowForPanel => {
    panelWindow = windowForPanel as unknown as Window;
    panelWindow['postMessageToGraphSerializer'] = (speed: ZapSpeed) => {
      if (speed === 'slow' || speed === 'normal' || speed === 'fast') {
        sessionSettings.zapSpeed = speed;
        inspected.eval('if (window.receivePanelMessage) window.receivePanelMessage(' +
          JSON.stringify(speed) + ')');
      }
    };
    showGraph();
    attach();
  });
});

window.cnvMiniDemo = {
  features: [panelOf('home', CORE_PANEL.home), ...enabled().map(({ id }) => panelOf(id, MANIFESTS[id])), panelOf('account', CORE_PANEL.account)],
  icon, initial, render, act: handle, where
};

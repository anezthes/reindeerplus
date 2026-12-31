// @ts-nocheck
window.Vaadin = window.Vaadin || {};
window.Vaadin.Flow = window.Vaadin.Flow || {};
window.Vaadin.Flow.jsDefinitions = window.Vaadin.Flow.jsDefinitions || {};
window.Vaadin.Flow.jsSnippets = window.Vaadin.Flow.jsSnippets || {};
window.Vaadin.Flow.jsDefinitionsWithExecutionContext = window.Vaadin.Flow.jsDefinitionsWithExecutionContext || {};
window.Vaadin.Flow.jsDefinitionModules = window.Vaadin.Flow.jsDefinitionModules || {};
window.Vaadin.Flow.getJsDefinitionModules = window.Vaadin.Flow.getJsDefinitionModules || function (keys) { return keys.map((key) => { if (!Object.hasOwn(window.Vaadin.Flow.jsDefinitionModules, key)) { throw new Error(`${key} is not loaded, since no view shown so far loaded it. A module is loaded with the views that reach the @JsDefinition that imports it, as a @JsModule is.`); } return window.Vaadin.Flow.jsDefinitionModules[key]; }); };
window.Vaadin.Flow.jsSnippets["a866c2484e7d0141ec36005a3a239d05f58f4e9395c1ed5d6eea73cf1c92bd86"] = function ($0, $1) {
  return function (event, element) {
return event.detail >= $0 && event.detail <= $1;
  };
};
window.Vaadin.Flow.jsDefinitions["10ebe7f6870169a14e79575e4cf837ff390531a99fda4798e766515155092dd4"] = async function ($0) {
setTimeout(() => {
    try {
       this._nextFocusIsFromClient = false;
       this.focus($0);
    } finally {
       this._nextFocusIsFromClient = true;
    }
}, 0)

};
window.Vaadin.Flow.jsDefinitions["a3d734b4067788d21fe10101125f1072c46eaa939ac91f8e4d683c017f5c6350"] = async function () {
setTimeout(() => {
    try {
        this._nextBlurIsFromClient = false;
        this.blur();
    } finally {
       this._nextBlurIsFromClient = true;
    }
}, 0)

};
window.Vaadin.Flow.jsSnippets["007b9cafef042b19c05443baa481c2ff7286eb4ce73d4557db2cd8cf9e66d250"] = function ($0, $1, $2, $3, $4, $5, $6, ...$7) {
  return function (event, element) {
return window.Vaadin.Flow.shortcut.matchKeydown(event, {
  keys: $7,
  requiredModifiers: $0,
  forbiddenModifiers: $1,
  checkOwnerScope: $2,
  ownerSelector: $3,
  preventDefault: $4,
  stopPropagation: $5,
  resetFocus: $6
});
  };
};
window.Vaadin.Flow.jsDefinitions["6ae4b445b180f091b6a90b1edcc10f943358bb5b2647dac998cb3087932ea217"] = async function ($0, $1, $2, $3, $4, $5, ...$6) {
window.Vaadin.Flow.shortcut.registerKeydownDelegate(this, $0, {
  keys: $6,
  requiredModifiers: $1,
  forbiddenModifiers: $2,
  checkBoundary: $3,
  resetFocus: $4,
  allowDefault: $5
});
};
window.Vaadin.Flow.jsDefinitions["8b7855f49b0dfe6bbe05f6982997d008b3ea8a4d99874b68252a4ae9be0d640a"] = async function ($0) {
document.dir = $0
};
window.Vaadin.Flow.jsDefinitions["ea90bba3ea765cf5cc46c9e1791b670d668732e36804f6df2449e76631a5effb"] = async function ($0) {
const url = new URL($0, document.baseURI);
url["clientNavigation"] = true;
window.dispatchEvent(new CustomEvent('vaadin-router-go', { detail: url}));

};
window.Vaadin.Flow.jsDefinitions["38e7f70e83bb719b04d035465c1113f85a53e26f21aa8edb408085b53fa90cbf"] = async function ($0, $1, $2, ...$3) {
const putFunctions = (target, paths, functions) => paths.forEach((path, i) => {
  let parent = target;
  for (let j = 0; j < path.length - 1; j++) {
    parent = parent[path[j]];
  }
  parent[path[path.length - 1]] = functions[i];
});
putFunctions($0, $2, $3);
this.updateConfiguration($0, $1);

};
window.Vaadin.Flow.jsDefinitions["a2c9f5498af2961b29f97930305fb77ce903838edbb6f06afc0512303214c29f"] = async function ($0, $1, $2, ...$3) {
const putFunctions = (target, paths, functions) => paths.forEach((path, i) => {
  let parent = target;
  for (let j = 0; j < path.length - 1; j++) {
    parent = parent[path[j]];
  }
  parent[path[path.length - 1]] = functions[i];
});
putFunctions($1, $2, $3);
this[$0](...$1);

};
window.Vaadin.Flow.jsDefinitions["bb53f7875341b4900675d78a080fe69a592c20cf6f5b12ac5da5a59f9c7a5ff7"] = async function ($0, $1, ...$2) {
const putFunctions = (target, paths, functions) => paths.forEach((path, i) => {
  let parent = target;
  for (let j = 0; j < path.length - 1; j++) {
    parent = parent[path[j]];
  }
  parent[path[path.length - 1]] = functions[i];
});
putFunctions($0, $1, $2);
customElements.get('vaadin-chart').__callHighchartsFunction('setOptions', true, $0);

};
window.Vaadin.Flow.jsDefinitions["f018863acc01600df4a5294d3de42c970e6e325f5c3140c29646eb65916830ed"] = async function ($0, $1, $2, $3, ...$4) {
const putFunctions = (target, paths, functions) => paths.forEach((path, i) => {
  let parent = target;
  for (let j = 0; j < path.length - 1; j++) {
    parent = parent[path[j]];
  }
  parent[path[path.length - 1]] = functions[i];
});
putFunctions($2, $3, $4);
this.__callChartFunction('addSeriesAsDrilldown', this.configuration.series[$0].data[$1], $2);

};
window.Vaadin.Flow.jsDefinitions["4c572ce35f5d91718fc432484ba2654d6fc7cca9225b68c54ed5a4f968676c6b"] = async function ($0) {
this.disabled = $0
};
window.Vaadin.Flow.jsSnippets["0a2f719adc5906f63f8dc5f1b8d0389a1d9ebc0572c7be0401c9e9ce3bf5f0b1"] = function () {
  return function (event, element) {
return !event.composedPath().some(e => e.tagName
        && (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA'
                || e.isContentEditable === true));
  };
};
window.Vaadin.Flow.jsSnippets["3bc4e2caabe473b94decf7c51b39946d6874b02d67c859ee80b8dce241e37425"] = function ($0) {
  return function (event, element) {
return event.clipboardData?.getData($0) || null;
  };
};
window.Vaadin.Flow.jsSnippets["c6574d63e63e727f728ac51a055022d368c5b6ebb9bd4d7ca9b64a1e82951e8a"] = function ($0) {
  return function () {
const upload = (event) => window.Vaadin.Flow.clipboard
        .uploadPastedFiles(event, this, $0);
this.addEventListener('paste', upload);
return () => this.removeEventListener('paste', upload);
  };
};
window.Vaadin.Flow.jsDefinitions["1b843fc1cd25c2e33dbdacc5889d1b1b0874bf40d04bb29e36a27f357f7abb55"] = async function () {
window.Vaadin.Flow.comboBoxConnector.initLazy(this)
};
window.Vaadin.Flow.jsDefinitions["9241eb98d9bf5c9e81fd05d2a9db46b438f82da9f30c136fe92b25e416c41f9e"] = async function ($0) {
this._inputElementValue = $0
};
window.Vaadin.Flow.jsDefinitions["dfd5d9cf134aa3585e2eead82d9c45d6a904787f21ac452c41c958ec5c868df4"] = async function ($0) {
$0.$connector?.reset()
};
window.Vaadin.Flow.jsDefinitions["149a69e3dd97b8fb0e1fd4a5cc564dae3c05ce2db2e48a6404dbdd37869c53ba"] = async function () {
window.Vaadin.Flow.contextMenuConnector.initLazy(this)
};
window.Vaadin.Flow.jsDefinitions["2531fa76fa788d8fa6df1d335d01dded700615f9e78049522c1e777f4f31aa55"] = async function ($0) {
this.listenOn=$0;
};
window.Vaadin.Flow.jsDefinitions["40701740c4e2caa92a211a6334333c11def9e935fb61fabaf5ba85409a146c37"] = async function () {
if (this.$contextMenuTargetConnector) { this.$contextMenuTargetConnector.removeConnector() }
};
window.Vaadin.Flow.jsDefinitions["90b0dce749f4d1c28590328f7304dd1567446ef5b3ed5a6909e6261579e0987e"] = async function ($0) {
window.Vaadin.Flow.contextMenuTargetConnector.init(this);
this.$contextMenuTargetConnector.updateOpenOn($0);
};
window.Vaadin.Flow.jsDefinitions["ec09bfe670acc5aeb8c68cf7467b904c94a5418944e2a018e4dc77942dcbf499"] = async function ($0) {
window.Vaadin.Flow.contextMenuConnector.setChecked(this, $0)
};
window.Vaadin.Flow.jsDefinitions["936f617b5fd2eb26850c157e3744e6b2d04be8fefbed175a922d880f691a6de5"] = async function ($0) {
window.Vaadin.Flow.datepickerConnector.initLazy($0)
};
window.Vaadin.Flow.jsDefinitions["5227f0d426f90ccbcd40b38ba3bad0fab0d6ab548501d96d342baacc6306490f"] = async function ($0, $1) {
this.$.overlay.$.overlay.style[$0]=$1
};
window.Vaadin.Flow.jsDefinitions["6e5c43c967fb2864c4b6c8835560c263fbe3693efe88207ddb991e401df57968"] = async function () {
  this.$.overlay.addEventListener('vaadin-overlay-close', () => {
    document.addEventListener('vaadin-overlay-close', (e) => {
      if (!e.defaultPrevented && e.detail.overlay === this.$.overlay) {
        e.preventDefault();
        this.$server.handleClientClose();
      }
    }, { once: true });
  });

};
window.Vaadin.Flow.jsDefinitions["aa42a536c69b448610453c3d4a354d4d47ddfb6a320fdb50cc58b33c003f1b1e"] = async function () {
window.Vaadin.Flow.fullscreen.exitFullscreen()
};
window.Vaadin.Flow.jsDefinitions["20cc10f48706e4c3c0264adbb557f0d66afd71f4951e9401ad5d42b2d63006ea"] = async function ($0) {
return window.Vaadin.Flow.geolocation.get($0)
};
window.Vaadin.Flow.jsDefinitions["9d37b595417b8b54c78a8a79d88d7da0d52f4c2bdd16435ad62bbfb6bb4c4223"] = async function ($0, $1) {
window.Vaadin.Flow.geolocation.watch(this, $0, $1)
};
window.Vaadin.Flow.jsDefinitions["f4e4d77d4b68e252da6f61135bda35d43a6eeefe65cb1642cc3c18e7cb2b194b"] = async function ($0) {
window.Vaadin.Flow.geolocation.clearWatch($0)
};
window.Vaadin.Flow.jsDefinitions["1cbcaa6511cbdab7f9311d9af10dd30e4873387423c5577cbcc8db960a530cb7"] = async function () {
this.$connector?.reset()
};
window.Vaadin.Flow.jsDefinitions["242c18e67df58aef53046ba4f6e047d84a81e06bc1ff27219079bb3477df1d3f"] = async function ($0, $1, $2) {
Vaadin.Flow.clients[$0].getByNodeId($1)._flowId = $2
};
window.Vaadin.Flow.jsDefinitions["53cfc2504e149de174e6eaec2c4c298dd36798d9797d43b5b264fbd21592747e"] = async function () {
this.scrollToIndex(this._flatSize)
};
window.Vaadin.Flow.jsDefinitions["71e89516fe9e5f84dc8db9017000c68659cb02c1954031ab098903542d91855e"] = async function ($0) {
this.$connector?.setSelectionMode($0)
};
window.Vaadin.Flow.jsDefinitions["88ef9665be827bd1d62aa20eaaf78633d8f77f4980f0b5fbfcf5e40dda100dcf"] = async function ($0) {
if ($0) window.Vaadin.Flow.gridConnector.initLazy($0)
};
window.Vaadin.Flow.jsDefinitions["a1b313ab33177af9abf51d2bdad73a9e30ac9628368f3b87e43db84b9b43e673"] = async function ($0, $1) {
this.$connector.setFooterRenderer($0, { content: $1 })
};
window.Vaadin.Flow.jsDefinitions["d10117279c5101d73db098b7343ecc2a893b0724bdaf4434b1463b7d4e218b76"] = async function () {
this.generator = ({ item, column }) => {
    const { gridtooltips } = item ?? {};
    if (gridtooltips) {
        return (column ? gridtooltips[column._flowId] : null) ?? gridtooltips.row;
    }
}

};
window.Vaadin.Flow.jsDefinitions["d52ca355af89e9d727cfcd28ffd9ee51e8e3423b5dc4fc1104a53161f240f59c"] = async function ($0, $1, $2, $3) {
this.$connector.setHeaderRenderer($0, { content: $1, showSorter: $2, sorterPath: $3 });
};
window.Vaadin.Flow.jsDefinitions["edf9282570a61e7f05d5719858da61a75b9ecec415dc9abee4c648305495fa57"] = async function ($0) {
this.$connector?.setSorterDirections($0)
};
window.Vaadin.Flow.jsDefinitions["6a886ac82bcd4bfa25edc9c84f72c83ef9b4076a63d879a4de360e6c4336b177"] = async function ($0, $1) {
const originalRender = this.renderer;
this.renderer = (root, container, model) => {
    const editingChanged = root.__editing !== model.item._editing;
    root.__editing = model.item._editing;

    // If the editing state changed, the root needs to be cleared
    if (editingChanged) {
        delete root._$litPart$; root.innerHTML = '';
    }

    // If editing, render the editor, otherwise use the original renderer
    if (root.__editing) {
        Vaadin.FlowComponentHost.setChildNodes($0, [model.item['_' + $1 + '_editor']], root);
    } else if (originalRender) {
        originalRender(root, container, model);
    } else {
        this._defaultRenderer(root, container, model);
    }
};

};
window.Vaadin.Flow.jsSnippets["b63c8875c82b288f08edbacf6a32ccfd58c7dd35cec5a7c4620d1fc3cb9bb305"] = function ($0) {
  return function () {
return window.Vaadin.Flow.loadOnDemand($0);
  };
};
window.Vaadin.Flow.jsDefinitions["3b3f11e279fe6914f03aa0fbe9e28f42fc17aa629e517fc301b211540795eab1"] = async function ($0) {
if(window.Vaadin.Flow.navigation) { window.addEventListener('vaadin-navigated', function(event) {    document.title = $0;
    if(window?.Vaadin?.documentTitleSignal) {
        window.Vaadin.documentTitleSignal.value = $0;
    }
}, {once:true}); }  else {     document.title = $0;
    if(window?.Vaadin?.documentTitleSignal) {
        window.Vaadin.documentTitleSignal.value = $0;
    }
 }
};
window.Vaadin.Flow.jsDefinitions["c409dd01bd42219d93e405a4f7d7da43436baef006b6658812ea233c840dc93d"] = async function ($0) {
    document.title = $0;
    if(window?.Vaadin?.documentTitleSignal) {
        window.Vaadin.documentTitleSignal.value = $0;
    }

};
window.Vaadin.Flow.jsDefinitions["13a551a72b15c4758bac3579620b7d0a42fa26bcb6af276d159c4af33a23d691"] = async function () {
return window.Vaadin.Flow.webPush.unsubscribe()
};
window.Vaadin.Flow.jsDefinitions["19316020b9079729ba69cc8d0378a8c00e66dde441ac380704572726e208fccc"] = async function ($0) {
return window.Vaadin.Flow.webPush.subscribe($0)
};
window.Vaadin.Flow.jsDefinitions["1bbe518ab7db44c80c20fc5edb6cd1a4d3bd5565f43d71e35a7d43caf5ff24e4"] = async function () {
return window.Vaadin.Flow.webPush.notificationGranted()
};
window.Vaadin.Flow.jsDefinitions["8fb3215476c0cedae7a8e41c1abee7476cd9b8f07377430aee086092b28e57d0"] = async function () {
return window.Vaadin.Flow.webPush.notificationDenied()
};
window.Vaadin.Flow.jsDefinitions["8fd90f50b521f44bacded3511eafb05a9f828405902bd79e8c96e403a525cf6e"] = async function () {
return window.Vaadin.Flow.webPush.getSubscription()
};
window.Vaadin.Flow.jsDefinitions["ba172f4afbf6bdd6a67f621f4aa9b19b8f942aa791869869ff2b0aa760e5e254"] = async function () {
return window.Vaadin.Flow.webPush.registrationStatus()
};
window.Vaadin.Flow.jsDefinitions["c0428b2ee8922c90d9851f6279e88d041835ae353cf78e83ed8bdeff228ec3b6"] = async function () {
window.Vaadin.Flow.menubarConnector.initLazy(this)
};
window.Vaadin.Flow.jsDefinitions["21b126d9fc96c175c3bcd113060b05c8029b6f85394e65faa2eee0a707ca7e73"] = async function ($0) {
this.renderer = (root) => {
  if (this.text) {
    root.textContent = this.text;
  } else {
    Vaadin.FlowComponentHost.setChildNodes($0, this.virtualChildNodeIds, root)
  }
}

};
window.Vaadin.Flow.jsDefinitions["cfbeb0cfd41842e8bf085d5ecea2e3622ee855fc2d09d73d30b8bec3ac8e3fa6"] = async function () {
Vaadin.FlowComponentHost.patchVirtualContainer(this)
};
window.Vaadin.Flow.jsDefinitions["2f05d825371a6ff73eccb93caa97bf9bafe188e4f420d949ee2cc5560c6e38f3"] = async function () {
this.scrollTop = this.scrollHeight - this.clientHeight
};
window.Vaadin.Flow.jsDefinitions["67ba36fc77111035fbdd9bdc4da7fe1d7dc13673f62ecda51cf6ef4d5f933643"] = async function () {
this.scrollTop = 0
};
window.Vaadin.Flow.jsDefinitions["b9dad8ddb8c5b59cf426f322381281a63b2a4c2826149d57b94b9188c776bd29"] = async function () {
return Vaadin.Flow.getBrowserDetailsParameters();
};
window.Vaadin.Flow.jsDefinitions["15363c15bbd98e936ebf62dabc2944f7019112032a8508d1fb040b87e4cda645"] = async function ($0) {
history.go($0)
};
window.Vaadin.Flow.jsDefinitions["56cbc32b7322521ad02f385f25fade4c72664030946a8dd3feb8861b15a3a450"] = async function () {
history.back()
};
window.Vaadin.Flow.jsDefinitions["87872161ab43fd43bdc968fe1ce27e8a497e6081768996dcc1c593ecd2d4ac3e"] = async function ($0, $1, $2) {
window.dispatchEvent(new CustomEvent('vaadin-navigate', { detail: { state: $0, url: $1, replace: true, callback: $2 } }));
};
window.Vaadin.Flow.jsDefinitions["8e2694984b5054d8ac45cfcd1ace341d478fb010b93455d32f9b7f33897daa0b"] = async function ($0, $1, $2) {
window.dispatchEvent(new CustomEvent('vaadin-navigate', { detail: { state: $0, url: $1, replace: false, callback: $2 } }));
};
window.Vaadin.Flow.jsDefinitions["a103c5ee48e15a7630717692c410e69968b920a7869d768dc4a25bc481c89a78"] = async function () {
history.forward()
};
window.Vaadin.Flow.jsDefinitions["a8add19490eedd4f9ee29054e6df471c7dd557c47c616adb465b0009f061a134"] = async function ($0, $1) {
setTimeout(() => { window.history.pushState($0, '', $1); window.dispatchEvent(new CustomEvent('vaadin-navigated')); })
};
window.Vaadin.Flow.jsDefinitions["a9a9d26be83b2e0e80c6289ccdfe4d378ab8490108db97afeb32452c717040ef"] = async function ($0, $1) {
setTimeout(() => { window.history.replaceState($0, '', $1); window.dispatchEvent(new CustomEvent('vaadin-navigated')); })
};
window.Vaadin.Flow.jsDefinitionsWithExecutionContext["8dd7e62db67c48230ec64883b8c30a0c81bf4f982d2f82c2c211af10d68ff17e"] = async function ($executionContext, $0, $1) {
window.dispatchEvent(new CustomEvent('vaadin-redirect-pending', {detail: {url: $0}}));
if ($1 == '_self') $executionContext.stopApplication();
window.open($0, $1);

};
window.Vaadin.Flow.jsDefinitions["006d54d51dc94622275d974c1eb1cc625807478543b864740f89177bb087cc91"] = async function ($0, $1) {
document.documentElement.setAttribute('theme', $0);
document.documentElement.style.colorScheme = $1;

};
window.Vaadin.Flow.jsDefinitions["231c33d49d635a3a114b75fa7d830d35ae114896f969613ec36eb0dfaeb45d68"] = async function () {
document.documentElement.removeAttribute('theme');
document.documentElement.style.colorScheme = '';

};
window.Vaadin.Flow.jsDefinitions["829ba60e56c9ba175820ab9bee8609da3a4ddb0ebacffa9dcb361a57975fb80b"] = async function () {
return document.dir
};
window.Vaadin.Flow.jsDefinitions["9ed08c09397182994fe6cafda497a3f5a2ac315050909cee0851724383d27373"] = async function () {
return window.location.href
};
window.Vaadin.Flow.jsDefinitions["b207f112a9e03000b50eca1611c202bfb9dff4bad92802fcd97768e9f2a62ef5"] = async function () {
window.location.reload();
};
window.Vaadin.Flow.jsDefinitions["199bde45c5c10bd8815ea507bc93712e361f6b01072dc205c78f0e9988d2737b"] = async function ($0, $1, $2) {
window[$0].setItem($1,$2)
};
window.Vaadin.Flow.jsDefinitions["88476f320b408654dfbcfa1cbfe5f7d3987720c71fcd7b9e3a4bc2ea5f236319"] = async function ($0, $1) {
return window[$0].getItem($1);
};
window.Vaadin.Flow.jsDefinitions["d50f1bd777546457eb0ef5a3f7e020d9c9bb34c5b04ec64d72c9b6cb3d5c053c"] = async function ($0) {
window[$0].clear()
};
window.Vaadin.Flow.jsDefinitions["fae695156330ac2c6cb272d48c7f9c459c49d36ce97a2e3a8447bd38d3776933"] = async function ($0, $1) {
window[$0].removeItem($1)
};
window.Vaadin.Flow.jsDefinitions["1ef17b8c9839c00f69107e00a90254f606e70f30d2405266a53a8226976b16c8"] = async function ($0) {
this.target = $0
};
window.Vaadin.Flow.jsDefinitions["208ffe79f2c8eb87e2001cc090ef68cdeaeca162bf982840d91706084d525e15"] = async function () {
((window.Vaadin ||= {}).Flow ||= {}).popover ||= {}
};
window.Vaadin.Flow.jsDefinitions["27b094a988248dec25b661acb0b99a0964af6e4fe060ed9bdb2ddc07785c577a"] = async function ($0) {
const popover = window.Vaadin.Flow.popover;
popover.defaultHoverDelay = $0;
popover.setDefaultHoverDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["46cb276e548208b399536f6b69fdc567af2078e896c7311aaca7b507f477a43c"] = async function ($0) {
const popover = window.Vaadin.Flow.popover;
popover.defaultFocusDelay = $0;
popover.setDefaultFocusDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["e40bfcf85d4b9b451305db826cbe1052f81b8c6db54e062913fbf42523a70c97"] = async function ($0) {
const popover = window.Vaadin.Flow.popover;
popover.defaultHideDelay = $0;
popover.setDefaultHideDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["466d188fc2fb5b0ce075350c21d25c812cd8a67dedd3f477eb91a9b248e48805"] = async function ($0) {
return window.Vaadin.Flow.screenOrientation.lock($0)
};
window.Vaadin.Flow.jsDefinitions["d9b8803c06db5e30cb7268e75eb47353e65afaa076b0607e7dd7f63ede9d62a5"] = async function () {
window.Vaadin.Flow.screenOrientation.unlock()
};
window.Vaadin.Flow.jsDefinitions["20ab0c33cd71bec92491bfab981951088f4346703ddfd0ee4b5c5eb6481993ad"] = async function ($0, $1) {
setTimeout(() => {
  const i = this.inputElement;
  if (!i) return;
  i.setSelectionRange($0, $1);
  const autoselect = this.autoselect;
  try {
    this.autoselect = false;
    this._nextFocusIsFromClient = false;
    this.focus();
  } finally {
    this.autoselect = autoselect;
    this._nextFocusIsFromClient = true;
  }
}, 0)

};
window.Vaadin.Flow.jsDefinitions["09b287d03d72a76af3f553440a97f3adf8f55e9d0e741470949fc4509ece6849"] = async function ($0) {
const tooltip = window.Vaadin.Flow.tooltip;
tooltip.defaultHoverDelay = $0;
tooltip.setDefaultHoverDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["17b77ae246718bdd64ce1481c3a998e4cc63b032a0fa3ab4ad07a1147174a70e"] = async function ($0) {
const tooltip = window.Vaadin.Flow.tooltip;
tooltip.defaultHideDelay = $0;
tooltip.setDefaultHideDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["608957e2877d0f207325b080fc16809a95b9173764a0e5d9f2c9826a7bc842ff"] = async function ($0) {
this.target = $0;
};
window.Vaadin.Flow.jsDefinitions["6fd9c9bcbe44cdb02363338c1e65465916231a08fdc9e4b4d4690fb5f2da7338"] = async function ($0) {
const tooltip = window.Vaadin.Flow.tooltip;
tooltip.defaultFocusDelay = $0;
tooltip.setDefaultFocusDelay?.($0)

};
window.Vaadin.Flow.jsDefinitions["aadbb6ae7f6d82ff5752b130c71a70c8f04d314e12f693578b69602b11ff1a19"] = async function () {
((window.Vaadin ||= {}).Flow ||= {}).tooltip ||= {}
};
window.Vaadin.Flow.jsDefinitions["8eebb9b746f91906612e06b1fafc090bc44e2a176b65b51e44213eaedce82b62"] = async function ($0) {
this.invalid = $0
};
window.Vaadin.Flow.jsDefinitions["7246299a148f91d1f46dbacd489babd35d0ddf8e11f8d5e30eee3094f908a150"] = async function ($0) {
$0.addEventListener('items-changed', function(){ this.$server.updateSelectedTab(true); });
};
window.Vaadin.Flow.jsSnippets["9599fce3e56cdf005adf39075e0c43a442682cadda8b48bb282727636e478245"] = function ($0, $1) {
  return function (event) {
window.Vaadin.Flow.download.start($0(event), $1 ? $1(event) : undefined, event)
  };
};
window.Vaadin.Flow.jsSnippets["373a422faf6801ea0f50d058cf17211ed701e90c16bb98acb634e6b9d99f335e"] = function ($0, $1) {
  return function (event) {
((u) => /^[\x00-\x20]*javascript:/i.test(String(u)) || window.open(u, "_blank", $1(event)))($0(event))
  };
};
window.Vaadin.Flow.jsSnippets["32c24790e3eaeec8cf1719ac36acd12cbc586d07bc165965bf2dc5023b4fef11"] = function () {
  return function () {
return window.Vaadin.Flow.clipboard.readPayload()
  };
};
window.Vaadin.Flow.jsSnippets["49fb7ccf277483bc2831c7f7c503428fd47679a2461bf4f7c635ecaf1f03649d"] = function () {
  return function () {
return window.Vaadin.Flow.fullscreen.requestPageFullscreen()
  };
};
window.Vaadin.Flow.jsSnippets["4eb02e222e6e0df68cd448cba544c00b5b3ff857bf3fa77a71d93797c031cf0d"] = function ($0, $1) {
  return function () {
return window.Vaadin.Flow.fullscreen.requestComponentFullscreen($0, $1)
  };
};
window.Vaadin.Flow.jsSnippets["e773c2ff59e54900de86d9d2f79dfb2319afc10b0da25d2f548f2bd065a37abf"] = function ($0, $1, $2) {
  return function (event) {
const data = {};
if ($0) data.title = $0(event);
if ($1) data.text = $1(event);
if ($2) data.url = $2(event);
return navigator.share(data);
  };
};
window.Vaadin.Flow.jsDefinitions["65ec759ce1a553e3364a89182bd8f0e0b2d6eadc237f5c0e2cbcb3764a5e196a"] = async function ($0, $1) {
this[$0]=$1
};
window.Vaadin.Flow.jsSnippets["62b31efebf245d2eec2213634f8bc2e1d0e5ae8cf4bd39389dd7e874d4641bd1"] = function ($0) {
  return function () {
return $0
  };
};
window.Vaadin.Flow.jsSnippets["8a9df334021f28d5ca7b8d8e466fe4aedacbd875fbd9a918e024000642065e7f"] = function () {
  return function () {
return null
  };
};
window.Vaadin.Flow.jsSnippets["8c5c61df8f730077343d156f4cfea63f7904f24405ac311e9946627b5d5aef83"] = function ($0) {
  return function (event) {
return event[$0]
  };
};
window.Vaadin.Flow.jsSnippets["90c5b8b70e6f0c0ad3ef420336ee2a8d63f33642b7f495ff8ed43289d497d258"] = function ($0, $1) {
  return function () {
return $0[$1]
  };
};
window.Vaadin.Flow.jsSnippets["efec335b5f8f4d2921e21c48c55d431479fa7e9475bbe1557bb8a23fb9553878"] = function () {
  return function (event) {
return event
  };
};
window.Vaadin.Flow.jsSnippets["01504772d76afb7a1bc9b463281b403659481d990b25fc86c1752eb6261b11cc"] = function ($0) {
  return function () {
return window.Vaadin.Flow.elementResize.observe(this, $0);
  };
};
window.Vaadin.Flow.jsSnippets["3aa1712f074e5b3faa7069f0bfb1b60531f8b2adcf59d61c8d242a4c3926f0da"] = function ($0, $1) {
  return function () {
const id = setTimeout(() => $0(), $1);return () => clearTimeout(id);
  };
};
window.Vaadin.Flow.jsSnippets["3d4e827dd8fc0b7272af9da6f6bbb5510de8b295dbaec2e0b38a0d92f6c2e63a"] = function ($0, $1) {
  return function (event) {
$0(event).then(value => $1({ok: true, value: value})).catch(e => $1({ok: false, error: {name: (e && e.name) ? e.name : '',message: (e && e.message) ? e.message : String(e)}}));
  };
};
window.Vaadin.Flow.jsSnippets["5906146e4d12f131ea2469cf8855240c0bd6a90593cb2233158a99cc2612b34a"] = function ($0, $1) {
  return function (event) {
$0($1(event));
  };
};
window.Vaadin.Flow.jsSnippets["b0de49f96c4f18dd7836efe26d793e34a43def05422e8c4769dfb6ba7c96b2f0"] = function ($0, $1) {
  return function () {
this.addEventListener($1, $0);return () => this.removeEventListener($1, $0);
  };
};
window.Vaadin.Flow.jsSnippets["bb6ae4698d2884813d66ca939796c7ac87f8f99aae138d82844420793a3becf5"] = function ($0) {
  return function () {
$0();
  };
};
window.Vaadin.Flow.jsSnippets["d9aeba9a3e0db1362ebf01f55cae85612f815f347d0d434cda28f4240defde19"] = function ($0, $1, $2) {
  return function (event) {
$0[$1] = $2(event)
  };
};
window.Vaadin.Flow.jsSnippets["a5ed54da4e8e741699818656c923a59e1ef6b38f649a56d2a74fd921af07a770"] = function ($0, $1, $2) {
  return function (event) {
return window.Vaadin.Flow.clipboard.writePayload($0(event), $1(event), $2(event))
  };
};
window.Vaadin.Flow.jsSnippets["020c342c70f10e7ae01f1b9c5ba1988646a9ca77b9d0c5a73ac0ae1a40a0460e"] = function () {
  return function (event, element) {
return element.files.some(file => file.uploading)
  };
};
window.Vaadin.Flow.jsDefinitions["19ab8688a7f1b317d164aff3a06c07893bec092ce5f352d9aa95ec9874164fe0"] = async function ($0) {
this.maxFiles = $0
};
window.Vaadin.Flow.jsDefinitions["83d2708340e44b25cb43c2f45c6ec9889a9c3dc038479f2b02d5624fc048ef9d"] = async function () {
this.maxFiles = Infinity
};
window.Vaadin.Flow.jsDefinitions["990e6993bb1821b7a66b29ceb7754446ec6e8e8424d6d6822333c9275fc65922"] = async function () {
this.files = [];
};
window.Vaadin.Flow.jsDefinitions["ef2c29cfa43c666132befbf60f8b4ea59c708f22225a5d0ce31f35a4aca07ba4"] = async function () {
window.Vaadin.Flow.wakeLock.release(this)
};
window.Vaadin.Flow.jsDefinitions["f618145cba4ce7a6a6fc6186747c0f51732a52271d4b72240677c40a5358932f"] = async function () {
return window.Vaadin.Flow.wakeLock.request(this)
};
window.Vaadin.Flow.jsDefinitions["a153d71fe8f60e9a4aa2e17b19e66e80510af5ce5e5f1e266919b93aeefdbf00"] = async function ($0, $1) {
this.dispatchEvent(new CustomEvent($0, $1));
};
window.Vaadin.Flow.jsDefinitions["6ce8bde060953bdaa7c5874aa1512de6d0c51fee13ee02e6a46a41747a687a9f"] = async function ($0, $1) {
document.querySelectorAll($0).forEach(element => Object.entries($1).forEach(([name, value]) => element.setAttribute(name, value)));
};
window.Vaadin.Flow.jsDefinitions["229f4bb67dce9fb8c12019072984b19b7f272d67d9dca6fc0c58809d2f28b846"] = async function ($0, $1, $2, $3, $4, $5) {
window.Vaadin.setCompiledLitRenderer(this, $0, $1, $2, $3, $4, $5);
};
window.Vaadin.Flow.jsDefinitions["45c93a380f370546de753226d6c2f2c9a51638c330111eab77d3d3d8aab37dc9"] = async function () {
Vaadin.FlowComponentHost.patchVirtualContainer(this);
};
window.Vaadin.Flow.jsDefinitions["8aaa0a94ba24e91291193fda1b67ba35a450b6711429396d661c5ce551c2a715"] = async function ($0, $1) {
window.Vaadin.unsetLitRenderer(this, $0, $1);
};
window.Vaadin.Flow.jsDefinitions["b9dc225f3d4173dfb7325880f011e4439106919689981288f82d15e14db04bec"] = async function ($0, $1, $2, $3, $4, $5) {
window.Vaadin.setLitRenderer(this, $0, $1, $2, $3, $4, $5);
};
window.Vaadin.Flow.jsSnippets["01640e76e28889a2d3413b3a1d8b71629a406931e67b8ae101fc830b29866d2a"] = function () {
  return function (html, root, live, appId, itemKey, model, item, index, functions) {
return html`${Vaadin.FlowComponentHost.getNode(appId, item.nodeid)}`;
  };
};
window.Vaadin.Flow.jsSnippets["4bed0bbec6bcd463790ad68797a83d0037f168332269879ce463130efc7ce39a"] = function () {
  return function (html, root, live, appId, itemKey, model, item, index, functions) {
return html`${item.label}`;
  };
};
window.Vaadin.Flow.jsSnippets["9265cc145d4739c381aa0c39c3e8f81fa162777ae40c4cdee1ea0fe85e504a91"] = function () {
  return function (html, root, live, appId, itemKey, model, item, index, functions) {
return html`<button @click=${functions.click} .disabled=${item.disabled}>${item.label}</button>`;
  };
};
window.Vaadin.Flow.jsSnippets["b4443091a276a6866077818aec81a320466ef15e647737e7982978dfb3f438b8"] = function () {
  return function (html, root, live, appId, itemKey, model, item, index, functions) {
return html`<span>${item.label}</span>`;
  };
};
window.Vaadin.Flow.jsDefinitions["c576ddaac325b515ac97e2637affc1efbbe22b512f1f7d2abb4bd830a9332c49"] = async function ($0, ...$1) {
const path = $0.split('.');
const name = path.pop();
let target = this;
for (const step of path) {
    target = target[step];
}
return target[name](...$1);

};
window.Vaadin.Flow.jsDefinitions["0681681779b57c6c14be6e1bf8b7cfcea23a62594b0e03de09e1fe636969b5bc"] = async function ($0) {
window.Vaadin.Flow.flashClass(this, $0)
};
window.Vaadin.Flow.jsDefinitions["e7b693927bd509c4a14d03131e6d070dae9a2e0555082ca0b1abe354776ef029"] = async function () {
const el = this;
window.addEventListener('resize', evt => {
    const event = new Event("window-resize");
    event.w = document.documentElement.clientWidth;
    event.h = document.documentElement.clientHeight;
    el.dispatchEvent(event);
});

};
window.Vaadin.Flow.jsDefinitions["885fdf86a418353127918caa4411e7f08d942bc600a2f930f9fbfb3218dc5456"] = async function ($0) {
setTimeout(() => this.scrollIntoView($0), 0)
};
window.Vaadin.Flow.jsDefinitions["b325ba0022cf04c1b88cd7b2e869f4093906e18bd70a2ad066db47a2a33fe42b"] = async function () {
setTimeout(() => this.scrollIntoView(), 0)
};
window.Vaadin.Flow.jsDefinitionsWithExecutionContext["8e923af7e14454ae3cf85668a7b7a090c05c164371ea18be91d99fdd19fa6b5a"] = async function ($executionContext, $0, $1, $2, $3) {
$executionContext.attachExistingElement($0, $1, $2, $3);
};
window.Vaadin.Flow.jsDefinitionsWithExecutionContext["0794d6650632f3055cabfd9f93e7dd04ee4bef68ad74923c9c0ceebc1de38858"] = async function ($executionContext, $0) {
try {
  $executionContext.disposeInitializer($executionContext.getNode(this), $0);
} catch (e) {}

};
window.Vaadin.Flow.jsDefinitionsWithExecutionContext["52a05066f2c674f4a10ab704c751304dc8e55ba0f09658e82bc2d6006ab57776"] = async function ($executionContext, $0, $1) {
const node = $executionContext.getNode(this);
const cleanup = $1.apply(this);
if (typeof cleanup === 'function') {
  $executionContext.registerInitializer(node, $0, cleanup);
} else if (cleanup !== undefined && cleanup !== null) {
  console.error('addJsInitializer expression must return a function, null or undefined; got ' + (typeof cleanup));
}

};
window.Vaadin.Flow.jsDefinitions["f246327bb1eec4a1c01bad5f01af37b9279aebae28ac3f47a4a55b2bf6a59fa5"] = async function () {
return new Promise((resolve) => {
    (function poll() {
        if (window.Vaadin?.copilot?.noRoutesInProject) {
            window.Vaadin.copilot.noRoutesInProject();
            resolve();
        } else {
            setTimeout(poll, 100);
        }
    })();
});

};
window.Vaadin.Flow.jsDefinitions["24ac130799ef8806708eed9183cc38dadbfa3c8ad894bd01c428995f4c570605"] = async function ($0) {
setTimeout(() => history.pushState(null, '', $0));
};
window.Vaadin.Flow.jsDefinitions["ca20087b64d19a091c9606a5406f52a10f7237f42acab6a69521abd8c48d6115"] = async function ($0) {
setTimeout(() => history.pushState(null, '', location.pathname + location.search + '#' + $0));
};
window.Vaadin.Flow.jsDefinitions["5627bd046efd7b2836dd8d72865c0e05cc4aa18841d835c8a50517faded6e593"] = async function ($0) {
const link = document.createElement('link');link.rel = 'stylesheet';link.type = 'text/css';link.href = $0;document.head.appendChild(link);
};
window.Vaadin.Flow.jsDefinitions["3dc5671b04f4de3849d7b49aba7e277612c232242910866254140492fbc8250d"] = async function ($0) {
this.$server['}p']($0, false)
};
window.Vaadin.Flow.jsDefinitions["599fe6657c868a1b89f73e75871b6d8184a81300c17d4e6881b7a6cf9f8ad01e"] = async function ($0, $1) {
this.$server['}p']($0, true, $1)
};
if (import.meta.hot) {
  import.meta.hot.accept();
}
export {};
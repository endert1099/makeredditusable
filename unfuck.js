function removeFucker() {
    let elm = document.getElementById("configured-xpromo-blocking_xpromo_nsfw_blocking_desktop");

    if(elm != null) {
        elm.remove();
        document.body.style.overflow = 'auto';
        document.documentElement.style.overflow = 'auto';
    }
}

function removeSubFuckers() {
    let containers = [...document.getElementsByTagName("xpromo-nsfw-blocking-container")];

    if(containers.length == 0) return;

    containers.forEach(container => { 
        if(container.shadowRoot == undefined) return;
        
        let elm = container.shadowRoot.querySelector(".prompt");
        if(elm != null) elm.remove();
    });
}

function removeNewFucker() {
    let upsell = document.getElementById("desktop-dynamic-upsell-dialog");

    if(upsell != null) {
        upsell.remove();
        document.body.className = "";
    }
}

function removeAllFuckers() {
    removeFucker();
    removeSubFuckers();
    removeNewFucker();
}

window.addEventListener("load", () => {
  removeAllFuckers();
});
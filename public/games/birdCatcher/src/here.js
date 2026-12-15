const template = document.createElement("template");
template.innerHTML = `
<style>
span{
    color: #F76902;
    font-variant: small-caps;
    font-weight: bolder;
    font-family: sans-serif;
    user-select: none;
}
</style>
<span></span>
`;

class IGMHERE extends HTMLElement {
    constructor() {
        super();
        // 1 - attach a shadow DOM tree to this instance - this creates `.shadowRoot` for us
        //this.attachShadow({mode:"closed"});
        this.attachShadow({
            mode: "open"
        });
        // 2 - Clone `template` and append it
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        if (!this.dataset.text) this.dataset.text = "whatever it is";
        this.span = this.shadowRoot.querySelector("span");
    }

    static get observedAttributes() {
        return ["data-text"];
    }

    attributeChangedCallback(attributeName, oldVal, newVal) {
        console.log(attributeName, oldVal, newVal);
        this.render();
    }

    // called when the component is added to the page
    connectedCallback() {

        this.render()
    }

    disconnectedCallback() {
        this.span.onclick = null;
    }

    // a helper method to display the values of the attributes
    render() {
      
        const text = this.getAttribute('data-text') ? this.getAttribute('data-text') : "Nobody";
        this.shadowRoot.querySelector("span").innerHTML = `You are in ${text}`;

    }
}

customElements.define('igm-here', IGMHERE);
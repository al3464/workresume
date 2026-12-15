class CustomLogo extends HTMLElement{
    constructor(){
        super();
        this.attachShadow({mode: "open" });
        const span = document.createElement('span');
        span.setAttribute(
            'style',
            `background-color:${this.getAttribute(
                `background-color`
            )}; color:white; padding:2px; font-size: 20px;`
        );

        span.innerText = this.getAttribute('email-name');
        this.shadowRoot.appendChild(span);
    }
}

customElements.define('custom-logo', CustomLogo);
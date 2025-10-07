// 立即执行，注册 <my-button>
const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display:inline-block;
      padding:.5em 1.2em;
      border:none;
      border-radius:4px;
      background:var(--main-color, #409eff);
      color:#fff;
      font-size:14px;
      cursor:pointer;
    }
    :host([disabled]){
      opacity:.6;
      cursor:not-allowed;
    }
    :host(:hover){
      background:var(--main-color-hover, #66b1ff);
    }
  </style>
  <slot></slot>
`;

class MyButton extends HTMLElement {
    static get observedAttributes() { return ['disabled']; }
    constructor() {
        super();
        this.attachShadow({mode: 'open'});
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
    attributeChangedCallback(name, oldVal, newVal) {
        if (name === 'disabled') {
            this.style.pointerEvents = newVal !== null ? 'none' : '';
        }
    }
}
customElements.define('my-button', MyButton);
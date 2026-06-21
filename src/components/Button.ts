import {Component} from "./Component.ts";

export class Button extends Component {
    private text: string;
    private onClick: () => void;

    constructor(text: string, onClick: () => void) {
        super('button')
        this.text = text;
        this.onClick = onClick;
    }

    render() {
        this.element.textContent = this.text;
        this.element.addEventListener('click', () => this.onClick());
        return this.element;
    }
}
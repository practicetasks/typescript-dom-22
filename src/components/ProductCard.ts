import {Component} from "./Component.ts";

export class ProductCard extends Component{
    private name: string;
    private price: number;

    constructor(name: string, price: number) {
        super('div');
        this.name = name;
        this.price = price;
    }

    render() {
        // this.element.classList.add('card');
        // this.addClass('card');

        this.element.innerHTML = `
            <h3>${this.name}</h3>
            <p>${this.price}</p>
        `;

        return this.element;
    }
}


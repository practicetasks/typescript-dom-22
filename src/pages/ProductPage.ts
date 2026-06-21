import {Component} from "../components/Component.ts";
import type {Product} from "../types.ts";
import {ProductCard} from "../components/ProductCard.ts";

const products: Product[] = [
    {name: 'item1', price: 25000},
    {name: 'item2', price: 30000},
    {name: 'item3', price: 9999},
];

export class ProductPage extends Component {
    constructor() {
        super('div');
    }

    render(): HTMLElement {
        const grid = document.createElement('main');
        grid.classList.add('grid');

        products.forEach(product => {
            const card = new ProductCard(product.name, product.price);
            grid.append(card.render());
        });

        this.element.append(grid);
        return this.element;
    }
}

// <div>
//      <main>
//          <div class>
//      </main>
// </div>


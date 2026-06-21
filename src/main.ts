import {ProductPage} from "./pages/ProductPage.ts";
import './styles.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('#app не найден');
}

const page = new ProductPage();
app.append(page.render());

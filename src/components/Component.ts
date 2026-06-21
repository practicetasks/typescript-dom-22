export abstract class Component{
    protected element: HTMLElement;

    protected constructor(tag: string) {
        this.element = document.createElement(tag);
    }

    abstract render(): HTMLElement;
}
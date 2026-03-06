import type View from "./views/View";

export default interface Route {
    path: string;
    view: View;
    title: string
}

import type View from "./View";

export default interface Route {
    path: string;
    view: View;
    title: string
}

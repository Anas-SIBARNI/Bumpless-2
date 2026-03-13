import type View from "../client/src/views/View";

export default interface Route {
    path: string;
    view: View;
    title: string
}

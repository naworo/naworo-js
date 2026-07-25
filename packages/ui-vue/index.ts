import type { App } from "vue";
import { NaworoButton, NaworoOneLineText, NaworoPopup } from "./components";

const uiVue = {
    install(app: App): void {
        app.component("NaworoButton", NaworoButton);
        app.component("NaworoOneLineText", NaworoOneLineText);
        app.component("NaworoPopup", NaworoPopup);
    }
};

export { NaworoButton, NaworoOneLineText, NaworoPopup };

export default uiVue;

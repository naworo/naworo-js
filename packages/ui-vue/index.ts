import type { App } from "vue";
import { NaworoButton, NaworoInput, NaworoCheckbox, NaworoNavBar, NaworoIcon, NaworoOneLineText, NaworoPopup, NaworoSwitch } from "./components";

const components = [
    ["NaworoButton", "naworo-button", NaworoButton],
    ["NaworoInput", "naworo-input", NaworoInput],
    ["NaworoCheckbox", "naworo-checkbox", NaworoCheckbox],
    ["NaworoNavBar", "naworo-nav-bar", NaworoNavBar],
    ["NaworoIcon", "naworo-icon", NaworoIcon],
    ["NaworoOneLineText", "naworo-one-line-text", NaworoOneLineText],
    ["NaworoPopup", "naworo-popup", NaworoPopup],
    ["NaworoSwitch", "naworo-switch", NaworoSwitch]
] as const;

const uiVue = {
    install(app: App): void {
        components.forEach(([pascalName, kebabName, component]) => {
            app.component(pascalName, component);
            app.component(kebabName, component);
        });
    }
};

export { NaworoButton, NaworoInput, NaworoCheckbox, NaworoNavBar, NaworoIcon, NaworoOneLineText, NaworoPopup, NaworoSwitch };

export default uiVue;

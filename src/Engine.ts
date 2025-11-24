import kaplay from "kaplay";
import { crew } from "@kaplayjs/crew";
import kaplayUi from "./Plugins/KaplayUI";
import konsole from "./Plugins/Konsole";
import ErrorListenerPlugin from "./Plugins/ErrTriggerPlugin";
import watchPlugin from "./Plugins/Watch";

const k = kaplay({
    width: 1280,
    height: 768,
    letterbox: true,
    stretch: false,
    debug: true,
    crisp: false,
    plugins: [ ErrorListenerPlugin, konsole, kaplayUi, crew, watchPlugin ],
    font: "happy-o",
    buttons: {
        down: {
            keyboard: [ "down", "s" ]
        },
        up: {
            keyboard: [ "up", "w" ]
        },
        left: {
            keyboard: [ "left", "a" ]
        },
        right: {
            keyboard: [ "right", "d" ]
        },
        dash: {
            keyboard: [ "space", "z" ]
        },
        reload: {
            keyboard: [ "r", "`" ]
        },
        shoot: {
            mouse: [ "left" ]
        },
        accept: {
            keyboard: [ "enter", "space" ]
        },
        return: {
            keyboard: [ "backspace", "escape" ]
        },
    }
});


export default k;

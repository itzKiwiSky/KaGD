import k from "../../../../Engine";
import { editorManager } from "../EditorContext";

export default function addConfigHUD()
{
    const hud = k.add([
        k.rect(1024, 512, {
            radius: 20,
        }),
        k.pos(k.center().x, 320),
        k.anchor("center"),
        k.color(k.BLACK),
        k.fixed(),
        k.layer("hud"),
        k.z(100),
        k.opacity(0.5),
    ]);

    hud.hidden = true;

    return hud;
}
import k from "../../../../Engine";
import { editorManager } from "../EditorContext";
import addConfigHUD from "./LevelConfigEditor";

export let lvlConfig = null;
export let lvlPlay = null;

export default function addEditorButtons()
{
        // hud //
    lvlConfig = k.add([
        k.pos(32, 32),
        k.sprite("@config-o"),
        k.scale(0.85),
        k.fixed(),
        k.area(),
    ]);

    lvlPlay = k.add([
        k.pos(32, 96),
        k.sprite("@play-o"),
        k.scale(0.85),
        k.fixed(),
        k.area(),
    ]);

    lvlPlay.onUpdate(() => {
    });

    lvlPlay.onClick(() => {
        if (editorManager.isPlayMode)
        {
            lvlPlay.sprite = "@play-o"
            editorManager.resetPlayMode();
        }
        else
        {
            lvlPlay.sprite = "@pause-o"
            editorManager.enablePlayMode();
        }
    });

    const cfgHud = addConfigHUD();

    lvlConfig.onUpdate(() => {
        if (lvlConfig.isClicked())
        {
            editorManager.configUIShow = !editorManager.configUIShow;
            cfgHud.hidden = !editorManager.configUIShow;
            editorManager.canEdit = false;
        }
    });
}
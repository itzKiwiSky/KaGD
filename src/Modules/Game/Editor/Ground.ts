import k from "../../../Engine";
import { editorManager, LevelData } from "./EditorContext";

export default function addGround(levelData: LevelData)
{
    const line = k.add([
        k.sprite("gnd_line"),
        k.pos(0, levelData.groundLevel + 2),
        k.scale(2, 1),
        k.anchor("center"),
        k.layer("main"),
        k.z(-500),
        k.color(levelData.colors.gl)
    ]);

    const lineHitbox = k.add([
        k.rect(k.width(), 2, {
            fill: false,
        }),
        k.pos(-k.width() / 2, levelData.groundLevel + 2),
        k.area(),
        k.body({
            isStatic: true
        }),

        "ground",
    ]);

    lineHitbox.onUpdate(() => {
        lineHitbox.pos.x = editorManager.globalReferences["player"].pos.x - k.width() / 2;
    });

    line.onUpdate(() => {
        line.pos.x = k.getCamPos().x;
    });
}
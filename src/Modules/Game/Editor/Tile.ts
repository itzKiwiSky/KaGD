import { Color, Vec2 } from "kaplay";
import k from "../../../Engine";
import { editorManager, LevelData, objectDef } from "./EditorContext";


export default function addTile(levelData: LevelData, pos: Vec2, objID: string)
{
    const tile = k.add([
        k.pos(k.vec2(pos.x + 32, pos.y + 32) ?? k.vec2(0, 0)),
        k.rect(64, 64, {
            fill: false,
        }),
        k.area(),
        k.anchor("center"),
        k.offscreen({
            destroy: false,
            pause: true,
            unpause: true,
            hide: true,
        }),
        k.layer("main"),
        k.z(-400),
        k.rotate(editorManager.globalRotation),

        "objectEditor",

        {
            objID: objID,
            idx: 0,
            hitbox: null,
            repr: {},
        }
    ]);

    tile.on("added", () => {
        tile.repr = {
            x: tile.pos.x,
            y: tile.pos.y,
            id: objID,
            angle: tile.angle,
        }
        tile.idx = levelData.objects.push(tile.repr);
    });


    tile.onDraw(() => {
        k.drawSprite({
            sprite: `obj${objID ?? "objblock"}`,
            pos: k.vec2(0, 0),
            anchor: "center",
            scale: k.vec2(0.125),
        });
    });

    tile.onDestroy(() => {
        for (let idx = 0; idx < levelData.objects.length; idx++) 
        {
            const t = levelData.objects[idx];
            if (tile.pos.x === t.x && tile.pos.y === t.y)
            {
                levelData.objects.splice(idx, 1);
                tile.idx = idx;
            }
        }
    })

    tile.onUpdate(() => {
        if (tile.isHovering() && k.isMousePressed("right") && !k.isKeyDown("control") && editorManager.canEdit)
        {
            k.debug.log(tile.idx);
            tile.destroy();
        }
    });

    let def = objectDef[objID ?? "block"];

    if (def === undefined)
        def = objectDef["block"];
    
    const hitbox = tile.add([
        k.pos(-32, -32),
        k.area({
            shape: new k.Rect(
                k.vec2(def.offsetX ?? 0, def.offsetY ?? 0), 
                def.w ?? 32, def.h ?? 32),
        }),

        "objectHitbox"
    ]);

    if (def.kind === "solid")
    {
        hitbox.tags.push("solid");
        hitbox.use(k.body({ isStatic: true }));
    }


    tile.hitbox = hitbox;
    return tile;
}
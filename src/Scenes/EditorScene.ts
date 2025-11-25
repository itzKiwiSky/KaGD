import { MouseButton, Vec2 } from "kaplay";
import k from "../Engine";
import newButton from "../Interface/Button";
import drawEditorGrid from "../Modules/Game/Editor/GridEditor";
import addEnviromentBackground from "../Modules/Game/Editor/Background";
import addGround from "../Modules/Game/Editor/Ground";
import { editorManager, objectsNames, songNames } from "../Modules/Game/Editor/EditorContext";
import addTile from "../Modules/Game/Editor/Tile";
import addConfigHUD from "../Modules/Game/Editor/HUD/LevelConfigEditor";
import addPlayer from "../Modules/Game/Player";
import addEditorButtons, { lvlConfig, lvlPlay } from "../Modules/Game/Editor/HUD/MainEditorButtons";

k.scene("editorscene", () => {

    k.setGravity(3700);
    k.setCamPos(0, k.height() * 0.64);

    addEnviromentBackground(editorManager.levelData);

    addGround(editorManager.levelData);

    drawEditorGrid(64);

    const editPanel = k.add([
        k.pos(0, k.height() - 200),
        k.rect(k.width(), 200),
        k.area(),
        k.fixed(),
        k.layer("hud"),
        k.opacity(0.6),
        k.color(k.BLACK),
    ]);

    editorManager.globalReferences["music"] = k.play(
        editorManager.levelData.musicData.isCustom 
            ? editorManager.levelData.musicData.musicID.toString() 
            : songNames[editorManager.levelData.musicData.musicID]
    );
    editorManager.globalReferences["music"].stop();
    editorManager.globalReferences["music"].seek(0);
    //editorManager.globalReferences["music"].
    

    const player = addPlayer();
    player.pos = k.vec2(0, editorManager.levelData.groundLevel);
    player.paused;
    editorManager.globalReferences["player"] = player;

    addEditorButtons();

    
    for (let i = 0; i < objectsNames.length; i++)
    {
        const posY: number = 64;
        const spacing: number = 92;

        const tile = editPanel.add([
            k.pos(spacing + 96 * i, posY),
            k.sprite("button", {
                width: 64,
                height: 64,
            }),
            k.scale(1.12),
            k.anchor("center"),
            k.fixed(),
            k.area(),
            k.rotate(),
            k.layer("hud"),

            {
                objID: objectsNames[i],
                selected: false,
                targetAngle: 0
            },

            objectsNames[i],
        ]);

        //tile.scaleTo(64 / tile.width);

        k.on("rotateObject", "editobj", (dir: string) => {
            if (dir === "left")
                tile.targetAngle -= 90;
            if (dir === "right")
                tile.targetAngle += 90;
        });

        tile.onDraw(() => {
            k.drawSprite({
                sprite: `obj${objectsNames[i]}`,
                scale: k.vec2(0.116),
                anchor: "center"
            });
        });

        if (i == 0)
        {
            tile.selected = true;
            editorManager.objectIDSelected = tile.objID;
        }

        tile.onUpdate(() => {
            if(tile.selected)
                tile.pos.y = k.lerp(tile.pos.y, posY + 8, 0.1);
            else
                tile.pos.y = k.lerp(tile.pos.y, posY, 0.1);


            tile.angle = k.lerp(tile.angle, editorManager.globalRotation, 0.05);
        });
        
        tile.onMousePress((m) => {
            if (m == "left" && tile.isHovering())
            {
                editorManager.objectButtons.forEach((note, i, a) => {
                    note.selected = false;
                });
                editorManager.objectIDSelected = tile.objID;
                tile.selected = true;
            }
        });

        editorManager.objectButtons.push(tile);
    }

    //@ts-ignore
    //k.watch(editorManager.levelData, "objects", { customName: "objects" });
    //@ts-ignore
    k.watch(editorManager, "configUIShow", { customName: "showUI" });
    //@ts-ignore
    k.watch(editorManager, "canEdit", { customName: "canedit" });

    k.onUpdate(() => {

        // /!editPanel.isHovering() || !lvlConfig.isHovering() || !editorManager.configUIShow;
        if (editPanel.isHovering() && !editorManager.isPlayMode)
            editorManager.canEdit = false;
        else if (lvlConfig.isHovering() && !editorManager.isPlayMode)
            editorManager.canEdit = false;
        else if (lvlPlay.isHovering() && !editorManager.isPlayMode)
            editorManager.canEdit = false;
        else if (editorManager.configUIShow && !editorManager.isPlayMode)
            editorManager.canEdit = false;
        else if (editorManager.isPlayMode)
            editorManager.canEdit = false;
        else
            editorManager.canEdit = true;

        if (k.isKeyPressed("q"))
            editorManager.globalRotation -= 90;
        if (k.isKeyPressed("e"))
            editorManager.globalRotation += 90;
    });

    k.onMousePress((m: MouseButton) => {
        if (!editorManager.canEdit)
            return;

        if (m == "left")
        {
            let x: number = (Math.floor(k.toWorld(k.mousePos()).x / 64) * 64); 
            let y: number = Math.floor(k.toWorld(k.mousePos()).y / 64) * 64; 

            
            editorManager.levelData.objects.forEach((e, idx, a) => {
                if (x === e.x && y === e.y)
                    return;
            });

            addTile(editorManager.levelData, k.vec2(x, y), editorManager.objectIDSelected).trigger("added");
        }
    });

    k.onMouseMove((pos: Vec2, delta: Vec2) => {
        if (k.isMouseDown("right") && k.isKeyDown("control"))
        {
            editorManager.isMoving = true;
            k.setCamPos(k.vec2(k.getCamPos().x - delta.x / k.getCamScale().x, k.getCamPos().y - delta.y / k.getCamScale().y))
        }
        else
            editorManager.isMoving = false;
    });
});
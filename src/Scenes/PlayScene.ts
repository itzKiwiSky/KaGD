//@ts-nocheck

import { NavMesh, Vec2 } from "kaplay";
import k from "../Engine";
import addPlayer, { gun } from "../Modules/Game/Player";
import spreadRadial from "../Modules/Game/Misc/Spread";
import createBulletUI from "../Modules/Game/UI/BulletUI";
import createZombean from "../Modules/Game/AI/Zombean";
import InventoryController from "../Modules/Game/UI/InventoryController";

k.scene("playscene", () => {
    k.setLayers(["bg", "main", "hud"], "main");

    k.setGravity(3700);

    const gameManager = k.add([
        {
        }
    ]);

    addPlayer().paused = false;

    k.add([
        k.pos(32, k.height() - 64),
        k.rect(k.width() - 64, 32),
        k.area(),
        k.body({ isStatic: true }),

        "solid"
    ])
});
import k from "../../../Engine";
import { LevelData } from "./EditorContext";

export default function addEnviromentBackground(levelData: LevelData,)
{
    const bg = k.add([
        k.fixed(),
        k.layer("bg"),
        k.z(Number.MIN_SAFE_INTEGER),
    ])

    bg.onDraw(() => {

        const cam = k.getCamPos();
        const bgConfig = levelData.bgProps;

        const bgOffsetX = cam.x * bgConfig.factorX + bgConfig.offsetX;

        const bgOffsetY = cam.y * bgConfig.factorY + bgConfig.offsetX;

        const texW = 1024;
        const texH = 1024;


        const startX = Math.floor(bgOffsetX / texW) * texW;
        const startY = Math.floor(bgOffsetY / texH) * texH;

        // Tamanho da tela
        const screenW = k.width();
        const screenH = k.height();

        // Define fim do grid
        const endX = startX + screenW + texW;
        const endY = startY + screenH + texH;

        for (let x = startX; x <= endX; x += texW) {
            for (let y = startY; y <= endY; y += texH) {

                k.drawSprite({
                    sprite: levelData.bgID,
                    pos: k.vec2(x - bgOffsetX, y - bgOffsetY),
                    color: levelData.colors.bg
                });
            }
        }

    });
}
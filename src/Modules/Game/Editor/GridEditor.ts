import k from "../../../Engine";


export default function drawEditorGrid(cellSize: number = 64)
{
    const scw: number = k.width();
    const sch: number = k.height();

    const drawObject = k.add([
        k.fixed(),
        k.layer("main"),
        k.z(-1000),
    ]);

    drawObject.onDraw(() => {
        const camera = k.getCamPos();
        const scale: number = cellSize * k.getCamScale().x;

        let startX: number = Math.floor(camera.x / scale) * scale;
        let startY: number = Math.floor(camera.y / scale) * scale;

        //k.drawLine()
        for (let x: number = startX; x <= camera.x + scw; x += scale)
            k.drawLine({
                p1: k.vec2(x - camera.x, 0),
                p2: k.vec2(x - camera.x, sch),
                opacity: 0.5,
                color: k.BLACK,
                width: 2,
            });

        for (let y: number = startY; y <= camera.y + sch; y += scale)
            k.drawLine({
                p1: k.vec2(0, y - camera.y),
                p2: k.vec2(scw, y - camera.y),
                opacity: 0.5,
                color: k.BLACK,
                width: 2,
            });
    });
}
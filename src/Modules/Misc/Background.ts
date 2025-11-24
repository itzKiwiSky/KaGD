import { Color } from "kaplay";
import k from "../../Engine";

//col1 ?? k.rgb(74, 48, 82),
//col2 ?? k.rgb(123, 84, 128),

type BackgroundOpts = {
    speed: number;
    cellSize: number;
    offsetX: number;
    offsetY: number;
}

export default function addBackground(col1: Color = k.rgb(74, 48, 82), col2: Color = k.rgb(123, 84, 128), opts: BackgroundOpts = {
    speed: 50,
    cellSize: 64,
    offsetX: 0,
    offsetY: 0,
})
{
    function drawChecker()
    {
        for (let y: number = -2; y < k.height() / opts.cellSize; y++)
        {
            for (let x: number = -2; x < k.width() / opts.cellSize; x++)
            {
                k.drawRect({
                    pos: k.vec2(x * opts.cellSize + opts.offsetX, y * opts.cellSize + opts.offsetY),
                    width: opts.cellSize,
                    height: opts.cellSize,
                    color: (x + y) % 2 ? col1 : col2,
                });
            }
        }
    }

    k.beginPicture(new k.Picture());
    drawChecker();

    const pic = k.endPicture();
    const bgobj = k.add([
        k.pos(),
        k.picture(pic),

        {
            offsetX: 0,
            offsetY: 0,
        }
    ]);

    bgobj.onDestroy(() => {
        pic.free();
    });

    bgobj.onUpdate(() => {
        bgobj.offsetX += opts.speed * k.dt();
        bgobj.offsetY += opts.speed * k.dt();

        if(bgobj.offsetX >= opts.cellSize * 2)
            bgobj.offsetX = 0;
        if(bgobj.offsetY >= opts.cellSize * 2)
            bgobj.offsetY = 0;

        bgobj.pos.x = bgobj.offsetX;
        bgobj.pos.y = bgobj.offsetY;
    });

    return bgobj;
}
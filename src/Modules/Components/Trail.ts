import { Color, Comp, GameObj } from "kaplay";
import k from "../../Engine";


type TrailOpts =  {
    sprite:string,
    amount?:number,
    spreadBetweenClones?:number,
    
    startPointForColor?:number, // 0 means tail, 1 means origin
    colors?: Color[],
    
    startOpacity?:number,
    endOpacity?:number,

    startScale?:number,
    endScale?:number,
}

export interface TrailComp extends Comp
{
    trail: {
        data?: object,
        spread?: number,
        trailSpriteObj: undefined | GameObj
        amount: number,
        spreadBetweenClones: number,
        startPointForColor: number,
        colors: Color | Array<Color>,
        startOpacity: number,
        endOpacity: number,
        startScale: number,
        endScale: number,
    }
}


function blendColors(color1: Color, color2: Color, blendFactor: number): Color
{
    // Extract RGB components from color structures
    const rgb1 = [color1.r, color1.g, color1.b];
    const rgb2 = [color2.r, color2.g, color2.b];

    // Calculate blended RGB values
    const blendedRgb = rgb1.map((val, index) => (1 - blendFactor) * val + blendFactor * rgb2[index]);

    // Round and clamp blended RGB values
    return k.rgb(
        Math.round(blendedRgb[0]),
        Math.round(blendedRgb[1]),
        Math.round(blendedRgb[2]),
    );
}

export default function trail(opts: TrailOpts): TrailComp
{
    let sprIter: number = 0;

    return {
        id: "trailComp",
        require: [ "pos", "z", "sprite" ],

        trail: {
            data: [],
            spread: 0,

            trailSpriteObj: undefined,
            amount: opts.amount ?? 10,
            spreadBetweenClones: opts.spreadBetweenClones ?? 1,
            
            startPointForColor: opts.startPointForColor ?? 1,
            colors: opts.colors ?? [k.rgb(0, 0, 255)],
            
            startOpacity: opts.startOpacity ?? 0.5,
            endOpacity: opts.endOpacity ?? 0.25,

            startScale: opts.startScale ?? 1,
            endScale: opts.startScale ?? 0.5,
        },

        add()
        {
            const beanSpr = this;

            this.trail.trailSpriteObj = k.add([
                k.z(this.z - 1),
                k.pos(0, 0),
                "trailSprite" + sprIter,
                {
                    iterId: sprIter
                }
            ]);

            k.onDraw("trailSprite" + this.trail.trailSpriteObj.iterId, (o) => {
                for (let i in this.trail.data) {
                    if (this.trail.data[i] == undefined) break;
                    let choseColor = k.choose(this.trail.colors);

                    k.drawSprite({
                        sprite: opts.sprite,
                        color: blendColors(
                            this.trail.startPointForColor == 1 ? (this.color ?? k.WHITE) : choseColor,
                            this.trail.startPointForColor == 1 ? choseColor : (this.color ?? k.WHITE),
                            k.map(Number(i), 0, this.trail.data.length, 0, 1)
                        ),
                        pos: k.vec2(beanSpr.trail.data[i][0] + beanSpr.width / 2, beanSpr.trail.data[i][1] + beanSpr.height / 2),
                        frame: this.frame,
                        scale: k.lerp(this.trail.startScale, this.trail.endScale, Number(i) / this.trail.amount),
                        anchor: "botright",
                        opacity: k.map(Number(i), 0, this.trail.amount, this.trail.startOpacity, this.trail.endOpacity)
                    });
                }
            });
        },

        update() 
        {
            if (this.trail.spread % this.trail.spreadBetweenClones == 0) 
            {
                this.trail.data.unshift([this.pos.x, this.pos.y]);
                this.trail.data.length = this.trail.amount;
            }
            this.trail.spread++;
        },

        // runs when obj is destroyed
        destroy()
        {
            this.trail.data.length = 0;
            this.trail.data = undefined;
            this.trailSprite = undefined;
        }
    }
}
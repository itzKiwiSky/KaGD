import { Asset, Color, Comp, KAPLAYCtx, Shader } from "kaplay"
import k from "../../Engine";

function componentFill(k: KAPLAYCtx) {
    const fill1 = (_color = null, _opacity = 1) => {
        let fillColor = null
        let shaderLoaded = false
        let shaderData: Asset<Shader>;
        return {
            id: 'fill',

            fill(_color, _opacity = 1) 
            {
                if (_color instanceof Color) 
                {
                    fillColor = _color
                    this.use(
                        k.shader('fillColor', {
                            c: _color,
                            a: _opacity,
                        })
                    )
                } 
                else 
                {
                    fillColor = null
                    this.unuse('shader')
                }
            },

            add() {
                if (!shaderLoaded) {
                    k.loadShader(
                        'fillColor',
                        null,
                        `
                        uniform vec3 c;
                        uniform float a;
    
                        vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
                            if (texture2D(tex, uv).a > 0.0) return vec4(c.r, c.g, c.b, a);
                            discard;
                        }`
                    )
                }
                this.fill(_color, _opacity)
            },

            get fillColor() {
                return fillColor
            },
        }
    }
    return { fill1 }
}

export interface FillComp extends Comp
{
    fillColor: Color | null;

    fill(): void;
}

export default function fillComp(c: Color, a?: number): FillComp
{
    let shaderLoaded: boolean = false;

    return {
        id: "fill",

        fillColor: null,

        add()
        {
            if (!shaderLoaded)
            {
                k.loadShader(
                    '_fillColor',
                    null,
                    `
                    uniform vec3 c;
                    uniform float a;
        
                    vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) 
                    {
                        if (texture2D(tex, uv).a > 0.0) return vec4(c.r, c.g, c.b, a);
                        discard;
                    }`
                );

                shaderLoaded = true;
            }
        },

        fill()
        {
            if (c instanceof Color)
            {
                this.fillColor = c;
                this.use(k.shader("_fillColor", {
                    c: c,
                    a: a,
                }));
            }
            else
            {
                this.fillColor = null;
                this.unuse("shader");
            }
        }
    }
}
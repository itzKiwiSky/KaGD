import { Color, Vec2 } from "kaplay";
import k from "../Engine";

export default function newImageButton(parent, {
    size = [64, 64],
    position = k.vec2(0, 0),
    padding = [8, 8, 8, 8],
    outline = {
        width: 2,
        color: k.WHITE,
    },
    image = {
        sprite: "",
        color: k.WHITE,
        scale: 1,
        frame: 0,
    }
} = {})
{
    const button = parent.add([
        k.rect(size[0], size[1]),
        k.pos(position),
        k.fixed(),
        k.area(),
        k.color(k.WHITE),
        k.ui({ type: "button" })
    ]);

    const bg = button.add([
        k.sprite("button", { width: size[0], height: size[1] }),
        k.fixed(),
    ]);

    const sprite = bg.add([
        k.sprite(image.sprite, {
            frame: image.frame
        }),
        k.fixed(),
        k.scale(image.scale ?? 1),

    ]);

    button.onUpdate(() => {
        button.width = sprite.width * sprite.scale.x;
        button.height = sprite.height * sprite.scale.y;
        bg.width = sprite.width * sprite.scale.x;
        bg.height = sprite.height * sprite.scale.y;
    });


    button.onPressed(() => { 
        button.children[0].use(k.sprite("button", { width: size[0], height: size[1] }));
        button.children[0].frame = 1;
    });
    button.onReleased(() => { 
        button.children[0].use(k.sprite("button", { width: size[0], height: size[1] }));
        button.children[0].frame = 0;
    });
    button.onFocus(() => { 
        if (button.outline)
            button.outline.color = k.BLACK; 
    });
    button.onBlur(() => { 
        if (button.outline)
            button.outline.color = k.WHITE; 
    });

}

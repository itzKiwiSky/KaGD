import k from "./Engine";
import { assets, happyData } from "@kaplayjs/crew";

k.loadRoot("./"); // A good idea for Itch.io publishing later

function getFileName(path: string): string | null 
{
    const match = path.match(/([^\/]+)\.[^.]+$/);
    return match ? match[1] : null;
}

Object.keys(assets).forEach((key) => {
    const asset = assets[key];
    if (asset.kind == "Sprite")
    {
        k.loadSprite(`@${key.toLowerCase()}`, asset.sprite);
        k.loadSprite(`@${key.toLowerCase()}-o`, asset.outlined);
    }
});

k.loadSprite("button", "images/button.png", {
    slice9: { left: 3, top: 3, right: 3, bottom: 3 },
    sliceX: 2,
});

// @ts-ignore
const objModules = import.meta.glob('/assets/images/objects/*.png', { eager: true });

// @ts-ignore
const musicModules = import.meta.glob('/assets/music/*.ogg', { eager: true });
Object.keys(musicModules).forEach((el, i, a) => {
    k.loadMusic(`${getFileName(el).toLowerCase()}`, `music/${getFileName(el)}.ogg`);
});

//console.log(gndModules);

Object.keys(objModules).forEach((el, i, a) => {
    k.loadSprite(`obj${getFileName(el)}`, `images/objects/${getFileName(el)}.png`);
});

k.loadSprite("gnd_line", "images/gnd_line.png");


// bg load //
for (let i = 1; i < 4; i++)
    k.loadSprite(`bg${i}`, `images/bgs/bg${i}.png`);


// ground load //
for (let i = 1; i < 5; i++)
    k.loadSprite(`gnd${i}`, `images/grounds/ground_0${i}.png`);


k.loadSprite("icon_default", "images/FaceBaseEmoji.png");
k.loadSprite("explosion", "images/explosion.png", {
    sliceX: 3,
    sliceY: 3,
});


//@ts-ignore
k.loadBitmapFont("happy-o", happyData.outlined, happyData.width_o, happyData.height_o);


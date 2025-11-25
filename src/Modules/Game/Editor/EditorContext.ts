import { Color } from "kaplay";
import k from "../../../Engine";

export const objectsNames: Array<string> = [
    "block", "hblock", 
    "spike", "hspike", 
    "yellow_orb", "pink_orb", "blue_orb", "red_orb",
    "yellow_bump", "pink_bump", "blue_bump", "red_bump",
];

export type LevelData = { 
    bgID?: string; 
    groundID?: string; 
    groundLevel?: number; 
    colors?: { 
        obj: Color; 
        bg: Color; 
        gl: Color; 
    }; 
    bgProps?: { 
        offsetX: number; 
        offsetY: number; 
        factorX: number; 
        factorY: number; 
    }; 
    objects: Array<any>; 
}

export const editorManager = k.add([
    {
        globalReferences: {},

        levelData: {
            bgID: "bg2",
            groundID: "gnd1",
            groundLevel: k.height() - 128,
            colors: {
                obj: k.rgb(255, 255, 255),
                bg: k.rgb(50, 62, 142),
                gl: k.rgb(255, 255, 255),
            },
            bgProps: {
                offsetX: 0,
                offsetY: 0,
                factorX: 0.5,
                factorY: 0.5,
            },
            objects: [],
        },
        isMoving: false,
        objectsDebug: [],
        canEdit: true,
        objectButtons: [],
        objectIDSelected: "",
        isPlayMode: false,
        trailTickDraw: 20,

        globalRotation: 0,

        configUIShow: false,
    }
]);

export const objectDef = {
    "block": {
        offsetX: 0,
        offsetY: 0,
        w: 64,
        h: 64,
        kind: "solid"
    },
    "hblock": {
        offsetX: 0,
        offsetY: 0,
        w: 64,
        h: 20,
        kind: "solid"
    },
    "spike": {
        offsetX: 24,
        offsetY: 24,
        w: 16,
        h: 24,
        kind: "hazard"
    },
    "hspike": {
        offsetX: 24,
        offsetY: 38,
        w: 14,
        h: 14,
        kind: "hazard"
    },
    "yellow_orb": {
        offsetX: -6,
        offsetY: -6,
        w: 76,
        h: 76,
        kind: "boost"
    },
    "pink_orb": {
        offsetX: -6,
        offsetY: -6,
        w: 76,
        h: 76,
        kind: "boost"
    },
    "blue_orb": {
        offsetX: -6,
        offsetY: -6,
        w: 76,
        h: 76,
        kind: "boost"
    },
    "red_orb": {
        offsetX: -6,
        offsetY: -6,
        w: 76,
        h: 76,
        kind: "boost"
    },
    "yellow_bump": {
        offsetX: 2,
        offsetY: 56,
        w: 60,
        h: 8,
        kind: "boost"
    },
    "pink_bump": {
        offsetX: 2,
        offsetY: 56,
        w: 60,
        h: 8,
        kind: "boost"
    },
    "red_bump": {
        offsetX: 2,
        offsetY: 56,
        w: 60,
        h: 8,
        kind: "boost"
    },
    "blue_bump": {
        offsetX: 2,
        offsetY: 56,
        w: 60,
        h: 8,
        kind: "boost"
    },
}
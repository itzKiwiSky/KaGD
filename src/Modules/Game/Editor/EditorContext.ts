import { Color } from "kaplay";
import k from "../../../Engine";

export const objectsNames: Array<string> = [
    "block", "hblock", 
    "spike", "hspike", 
    "yellow_orb", "pink_orb", "blue_orb", "red_orb",
    "yellow_bump", "pink_bump", "blue_bump", "red_bump",
];

export const songNames: Array<string> = [ "synthbit" ];

export type LevelData = { 
    bgID?: string; 
    groundID?: string; 
    groundLevel?: number;
    musicData: {
        musicID: number;
        isCustom: boolean;
    };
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
            musicData: {
                musicID: 0,
                isCustom: false,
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

        resetPlayMode(){},
        enablePlayMode(){}
    }
]);

editorManager.resetPlayMode = () => {
    editorManager.globalReferences["player"].paused = true;
    editorManager.globalReferences["player"].pos.x = 0;
    editorManager.globalReferences["music"].stop();
    editorManager.globalReferences["music"].seek(0);
    k.setCamPos(0, k.getCamPos().y);
    editorManager.isPlayMode = false;
};

editorManager.enablePlayMode = () => {
    editorManager.globalReferences["player"].paused = false;
    editorManager.globalReferences["music"].seek(0);
    editorManager.globalReferences["music"].play();
    editorManager.isPlayMode = true;
};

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
        kind: "gravboost"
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
        kind: "gravboost",
    },
}
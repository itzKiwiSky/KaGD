import { KAPLAYCtx } from "kaplay";


export default function ErrorListenerPlugin(k: KAPLAYCtx)
{
    window.onerror = function(msg: string, src: string, ln: number, col: number, err: Error)
    {
        k.throwError(`${err.message}`);
    }
}
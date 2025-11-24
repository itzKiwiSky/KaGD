import k from "../../Engine";


export default function addPlayer()
{
    const player = k.add([
        k.pos(32, k.center().y),
        k.area(),
        k.body(),
        k.rect(48, 48),
        k.anchor("bot"),

        {
            jumpConstant: 880,
            icon: "default",
            safeAngle: 5,
            speed: 500,
        }
    ]);

    player.paused = true;

    const playerIcon = player.add([
        k.pos(0, -Math.floor(player.width / 2)),
        k.sprite("icon_" + player.icon),
        k.anchor("center"),
        k.rotate(),
        k.scale(0.42),
    ]);

    player.onUpdate(() => {
        // center camera to player
        k.setCamPos(player.pos);

    });

    player.onBeforePhysicsResolve((collision) => {
        if (collision.target.is(["block", "soft"]) && player.isJumping()) {
            collision.preventResolution();
        }
    });

    player.onPhysicsResolve(() => {
        k.setCamPos(player.pos);
    });

    player.onCollide("hazard", () => {

    });

    player.onUpdate(() => {
        if ((k.isKeyDown(["space", "z", "w", "up"]) || k.isMouseDown("left"))  && player.isGrounded())
            player.jump(player.jumpConstant);

        player.move(player.speed, 0);

        if (!player.isGrounded())
        {
            playerIcon.angle += 360 * k.dt();
        }
        else
        {
            let angle: number = Math.floor(playerIcon.angle % 360);
            playerIcon.angle = 90 * Math.round(angle / 90);
        }
    });

    return player;
}
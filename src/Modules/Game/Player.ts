import k from "../../Engine";


export default function addPlayer()
{
    const player = k.add([
        k.pos(0, k.center().y),
        k.area(),
        k.body(),
        k.rect(64, 64),
        k.anchor("bot"),

        {
            jumpConstant: 950,
            icon: "default",
            safeAngle: 5,
            speed: 600,
            gdd: false,
        }
    ]);

    player.paused = true;

    const playerIcon = player.add([
        k.pos(0, -Math.floor(player.width / 2)),
        k.sprite("icon_" + player.icon),
        k.anchor("center"),
        k.rotate(),
        k.scale(),
    ]);

    playerIcon.scale = k.vec2(64 / playerIcon.width);

    player.onUpdate(() => {
        // center camera to player
        k.setCamPos(player.pos);

    });

    player.onBeforePhysicsResolve((collision) => {
        if (collision.target.is(["solid", "ground"]) && player.isJumping()) {
            collision.preventResolution();
        }
    });

    player.onPhysicsResolve(() => {
        k.setCamPos(player.pos);
    });

    player.onCollide("hazard", () => {

    });

    player.onUpdate(() => {
        if (k.isKeyDown(["space", "z", "w", "up"]) /*|| k.isMouseDown("left"))*/ && player.isGrounded())
            player.jump(player.jumpConstant);

        player.move(player.speed, 0);

        player.gdd = player.isGrounded();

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
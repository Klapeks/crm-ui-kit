/** @type {import('socket.io-client').Socket} */
let socket = undefined;

window.addEventListener('load', () => {
    socket = io('', {
        autoConnect: true,
        transports: ["websocket"],
        secure: true,
        auth: { "type": "naliv-middleware-web" },
    });

    socket.on('web:reload', () => {
        window.location.reload();
    })
});

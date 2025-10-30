import type { Server as WebServer } from 'http';
import { Server } from 'socket.io';
import { WsPublisher } from '../shared/ws-publisher';

// Web Socket server
export class WsServer {
    private server: Server;

    constructor(
        readonly webServer: WebServer,
        private readonly wsPublisher: WsPublisher
    ) {
        this.server = new Server(webServer, {
            cors: {
                origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
                    // Allow requests with no origin (like mobile apps or curl requests)
                    if (!origin) return callback(null, true);
                    
                    // Allow localhost origins for development
                    if (origin.startsWith('http://localhost:') || origin.startsWith('https://localhost:')) {
                        return callback(null, true);
                    }
                    
                    callback(null, true); // Allow all origins for development
                },
                methods: ['GET', 'POST', 'OPTIONS'],
                credentials: true
            },
        });

        this.start();
    }

    getSocketIoInstance(): Server {
        return this.server;
    }

    private start = (): void => {
        this.server.on('connection', (socket) => {
            socket.on('subscribe', (channel) => {
                socket.join(channel);
                console.log(`Client "${socket.id}" joined: "${channel}"`);
                this.wsPublisher.onSub(socket, channel);
            });

            socket.on('unsubscribe', (channel) => {
                socket.leave(channel);
                console.log(`Client "${socket.id}" left: "${channel}"`);
            });
        });
    };
}

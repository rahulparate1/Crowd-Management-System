
// import { Injectable } from '@angular/core';
// import { io, Socket } from 'socket.io-client';
// import { Subject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class SocketService {

//   occupancyUpdates = new Subject<any>();
// alertUpdates = new Subject<any>();

//   private readonly socketUrl =
//     'https://hiring-dev.internal.kloudspot.com';

//   private socket: Socket | null = null;

//   connect(): void {

//     const token = localStorage.getItem('authToken');

//     if (!token) {
//       console.error('Socket connection failed: Auth token not found');
//       return;
//     }

//     if (this.socket?.connected) {
//       return;
//     }

//     this.socket?.disconnect();

//     this.socket = io(this.socketUrl, {
//       auth: {
//         token: token
//       },

//       extraHeaders: {
//         Authorization: `Bearer ${token}`
//       },

//       transports: ['polling', 'websocket'],
//       reconnection: true,
//       reconnectionAttempts: 5,
//       reconnectionDelay: 2000
//     });

//     this.socket.on('connect', () => {
//       console.log('Socket.IO connected successfully');
//     });

//     this.socket.on('connect_error', (error) => {
//       console.error('Socket connection error:', error.message);
//     });

//     this.socket.on('disconnect', (reason) => {
//       console.log('Socket disconnected:', reason);
//     });

//    // Live Occupancy Event
// this.socket.on('sim:event', (data) => {
//   console.log('Occupancy Fields:', Object.keys(data));
//   console.log(
//     'Occupancy Full Payload:',
//     JSON.stringify(data, null, 2)
//   );

//   this.occupancyUpdates.next(data);
// });

// // Crowd Alert Event
// this.socket.on('alert', (data) => {
//   console.log('Alert Fields:', Object.keys(data));
//   console.log(
//     'Alert Full Payload:',
//     JSON.stringify(data, null, 2)
//   );

//   this.alertUpdates.next(data);
// });
//   }

//   disconnect(): void {
//     this.socket?.disconnect();
//     this.socket = null;
//   }

//   get connected(): boolean {
//     return this.socket?.connected ?? false;
//   }
// }

import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  // Live event streams
  occupancyUpdates = new Subject<any>();
  alertUpdates = new Subject<any>();

  private readonly socketUrl =
    'https://hiring-dev.internal.kloudspot.com';

  private socket: Socket | null = null;

  // Connect Socket.IO
  connect(): void {

    const token = localStorage.getItem('authToken');

    if (!token) {
      console.error('Socket connection failed: Auth token not found');
      return;
    }

    if (this.socket?.connected) {
      return;
    }

    if (this.socket) {
      this.socket.disconnect();
    }

    this.socket = io(this.socketUrl, {
      auth: {
        token: token
      },
      extraHeaders: {
        Authorization: `Bearer ${token}`
      },
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000
    });

    // Connection successful
    this.socket.on('connect', () => {
      console.log('Socket.IO connected successfully');
    });

    // Connection error
    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message);
    });

    // Disconnection
    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    // Live Occupancy Event
    this.socket.on('sim:event', (data) => {
      this.occupancyUpdates.next(data);
    });

    // Crowd Alert Event
    this.socket.on('alert', (data) => {
      this.alertUpdates.next(data);
    });
  }

  // Disconnect Socket.IO
  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
  }

  // Check connection status
  get connected(): boolean {
    return this.socket?.connected ?? false;
  }
}

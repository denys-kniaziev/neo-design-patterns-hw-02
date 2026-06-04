import { User } from '../models/User';

export interface INotificationChannel {
    readonly name: string;
    send(user: User, message: string): void;
}

export interface ILogger {
    log(message: string): void;
}

export interface INotificationService {
    notify(user: User, message: string): void;
}

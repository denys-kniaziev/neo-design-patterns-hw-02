import { User } from "../models/User";
import {
  ILogger,
  INotificationChannel,
  INotificationService,
} from "../core/interfaces";

export class NotificationService implements INotificationService {
  constructor(
    private readonly channels: INotificationChannel[],
    private readonly logger: ILogger
  ) {}

  notify(user: User, message: string): void {
    this.channels.forEach((channel) => {
      this.logger.log(`Sending notification through ${channel.name}`);
      channel.send(user, message);
    });
  }
}

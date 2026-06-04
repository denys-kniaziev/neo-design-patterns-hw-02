import { INotificationChannel } from "../core/interfaces";
import { User } from "../models/User";

export class PushNotification implements INotificationChannel {
  readonly name = "Push";

  send(user: User, message: string): void {
    console.log(`Push sent to ${user.deviceToken}: ${message}`);
  }
}

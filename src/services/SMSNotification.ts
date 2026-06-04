import { INotificationChannel } from "../core/interfaces";
import { User } from "../models/User";

export class SMSNotification implements INotificationChannel {
  readonly name = "SMS";

  send(user: User, message: string): void {
    console.log(`SMS sent to ${user.phone}: ${message}`);
  }
}

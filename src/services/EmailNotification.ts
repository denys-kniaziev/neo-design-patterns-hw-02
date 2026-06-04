import { INotificationChannel } from "../core/interfaces";
import { User } from "../models/User";

export class EmailNotification implements INotificationChannel {
  readonly name = "Email";

  send(user: User, message: string): void {
    console.log(`Email sent to ${user.email}: ${message}`);
  }
}

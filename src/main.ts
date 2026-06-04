import {
  ILogger,
  INotificationChannel,
  INotificationService,
} from "./core/interfaces";
import { User } from "./models/User";
import { EmailNotification } from "./services/EmailNotification";
import { Logger } from "./services/Logger";
import { NotificationService } from "./services/NotificationService";
import { PushNotification } from "./services/PushNotification";
import { SMSNotification } from "./services/SMSNotification";

const user = new User("example@email.com", "+380123456789", "device-token-abc");

const channels: INotificationChannel[] = [
  new EmailNotification(),
  new SMSNotification(),
  new PushNotification(),
];

const logger: ILogger = new Logger();
const notificationService: INotificationService = new NotificationService(
  channels,
  logger
);

notificationService.notify(user, "Your payment was processed successfully!");

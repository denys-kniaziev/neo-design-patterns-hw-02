# Woolf University. Design Patterns Course. Homework – SOLID Principles

Refactor a notification system using SOLID principles in TypeScript. 

## Topic

Improve the architecture of an existing system by applying:

* Single Responsibility Principle
* Open-Closed Principle
* Liskov Substitution Principle
* Interface Segregation Principle
* Dependency Inversion Principle

## Requirements

The solution should separate user data, notification logic, logging, and notification channels into independent parts.

## Main Logic

The app should demonstrate:

* Using interfaces for abstractions
* Creating separate services for Email, SMS, and Push notifications
* Passing dependencies through constructors
* Avoiding direct creation of dependencies inside classes
* Sending notifications through a common notification interface
* Keeping `User` only as a data model

## Run

```bash
npx ts-node src/main.ts
```

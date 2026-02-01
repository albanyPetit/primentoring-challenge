# PrimeMentoring AI – Backend Technical Assessment - Albany Petit

This project is a simplified backend implementation of a credit-based mentoring platform, built as part of a technical assessment.

The goal of the implementation is to demonstrate backend architecture, business logic modeling, and clean API design using NestJS and TypeORM.

## 🏗️ Tech Stack

- **NestJS**
- **TypeORM**
- **PostgreSQL**
- **TypeScript**

## 📁 Project Structure

In addition to following the structure provided as part of the exercise, separate folders were created for enum types and, where applicable, for implemented DTOs. The project also includes simple request examples to facilitate testing of some of the implemented endpoints (these files are named `requests.http`.

src/  
├── bookings/  
│ ├── bookings.module.ts  
│ ├── bookings.controller.ts  
│ ├── bookings.service.ts  
│ ├── requests.http  
│ ├── entities/  
│ │ └── booking.entity.ts  
│ ├── dto/  
│ │ └── create-booking.dto.ts  
│ └── enums/  
│ └── booking-status.enum.ts  
│  
├── credits/  
│ ├── credits.module.ts  
│ ├── credits.controller.ts  
│ ├── credits.service.ts  
│ ├── requests.http  
│ ├── entities/  
│ │ ├── credit-package.entity.ts  
│ │ ├── credit-transaction.entity.ts  
│ │ └── user-credit.entity.ts  
│ └── enums/  
│ └── credit-transaction-type.enum.ts  
│  
├── users/  
│ ├── users.module.ts  
│ ├── users.controller.ts  
│ ├── users.service.ts  
│ └── entities/  
│ └── user.entity.ts  
│  
├── app.module.ts  
└── main.ts  

### Business Rules Implemented
- Users have a credit balance stored in `UserCredit`
- Credit purchases and usage are tracked via `CreditTransaction`
- The system prevents negative balances when consuming credits
- Credit logic is centralized in `CreditsService`
- Bookings must be scheduled **at least 24 hours in advance**
- Credits are deducted when a booking is created
- If the user does not have enough credits, the booking is rejected

## ⚠️ Known Limitations & Trade-offs

To keep the scope focused and within the assessment timeframe and the suggested effort, some features were intentionally simplified or left out:

- **Booking cancellation and credit refund**, as well as some Custom exceptions were not fully implemented
- **Database transactions** for booking + credit deduction were explored but not finalized
- **Mentor availability overlap validation** was not implemented
- Authentication and Database migrations out of scope

## 🚀 How to Run the Project

### 1. Clone the repository
### 2. Create the database manually if needed: In the sql console, type: CREATE DATABASE primentoring;
### 3. Run the application with `npm run start:dev`
### 4. The API will be available at: http://localhost:3000

## 🙌 Final Notes

This project prioritizes clean separation of concerns, business-driven backend logic, and realistic modeling of a credit-based system.

With additional time, the next steps would be to complete cancellation flows, enforce transactional consistency, extend booking validation rules and making useful testing cases to prove the flow is working as expected.

# 🏆 Telegram Gift Auction — Backend

Backend demo of a digital gift auction system, implemented as part of a developer contest.
The project focuses on correctness, concurrency safety, and atomic business logic.

---

## 📌 Description

This project simulates an auction system for digital gifts.
It demonstrates how to safely handle concurrent bids, user balances, and auction lifecycle
under high load using atomic database operations.

Key goals of the project:
- Correct business logic
- Atomic operations
- Concurrency safety
- Stability under high load

---

## 🛠 Tech Stack

- Node.js
- NestJS
- TypeScript
- MongoDB (Mongoose)

---

## ⚙️ Features

- Auction creation and lifecycle management
- Bidding with validation (bid must be higher than current price)
- Atomic bid placement using MongoDB conditional updates
- Automatic auction extension if a bid is placed in the last 30 seconds
- Automatic user creation on first request
- User balance management with reserved funds
- Concurrency-safe logic under high load

---

## 👤 User Logic

- Users are created automatically on first bid
- A default balance is assigned on creation
- Balance checks and reservations are atomic
- Failed bids do not affect user balance
- No race conditions during concurrent bidding

---

## 🔒 Concurrency & Atomicity

To prevent race conditions under high load:

- `findOneAndUpdate` with strict conditions is used for bid placement
- Only one request can update the auction state per bid
- User balance reservation is atomic
- Failed operations do not leave partial updates
- Auction end-time extension is handled safely

---

## 🚀 API Example

### Place a Bid

**Endpoint**

POST /auctions/:id/bid

Request Body
{
  "amount": 2000,
  "userId": "user_1"
}
Validation Rules
Bid amount must be higher than the current auction price
Auction must be active
Auction must not be expired
User must have sufficient balance
Responses
Status
Description
200 OK
Bid accepted
400 Bad Request
Invalid bid or insufficient balance
404 Not Found
Auction not found
✅ Как реально отправить запрос (пример)
curl (самый понятный)
curl -X POST http://localhost:3000/auctions/65a7f1c8a3b2c9e123456789/bid \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 2000,
    "userId": "user_1"
  }'
  Postman / Insomnia
Method: POST
URL:http://localhost:3000/auctions/{auctionId}/bid
Headers:Content-Type: application/json
Body → raw → JSON
{
  "amount": 2000,
  "userId": "user_1"
}

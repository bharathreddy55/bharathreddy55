# SeatSync · When two groups want the same seat

One group selects A1 and A2. Another selects A2 and A3. Whichever group loses A2 should be able to choose again without having to release a partial reservation.

[Guest checkout](https://seat-sync-ecru.vercel.app/demo) · [Booking workflow](workflows.md#seatsync) · [Source](https://github.com/bharathreddy55/SeatSync)

## Keeping a group together

The inventory service locks the requested PostgreSQL rows in one transaction. A successful group receives one hold ID and a five-minute deadline. The server checks both at confirmation. The countdown in the browser only displays the remaining time.

If the first group wins, A3 stays available. If the second wins, A1 stays available. Overlapping requests may have to wait, but the availability check and update happen together.

## When checkout times out

Inventory and booking have separate databases. The browser can lose a response after inventory has confirmed the seats. The booking service records a pending attempt before contacting inventory so a recovery worker can resume it.

| User report | What to inspect | Next action |
| --- | --- | --- |
| Checkout returns HTTP 202 | Stored payment attempt and reservation status | Poll My Bookings while the worker reconciles the attempt. |
| A refresh loses the confirmation | Original reservation ID and hold expiry | Read the stored status first. If no request arrived and the hold remains active, retry with the same idempotency key. |
| A confirmed reservation has no email | Confirmation outbox, Kafka acknowledgement and notification logs | Trace the message on `booking-confirmations-v1`. Avoid repeating checkout to trigger email. |

The publisher retries until Kafka acknowledges the message. A crash after delivery but before acknowledgement can produce duplicate email. Compare the booking references before treating a second email as a second purchase.

## Deployment and verification

1. Rehearse migrations on a restored copy of each service database. Check that the Kafka topic exists.
2. Roll out the event service first so new holds return a price quote. Update booking before enabling the new frontend.
3. Run `mvn -pl booking-service,event-service,user-service -am -Dgroups=integration test` with Docker available. Check the losing group has no partial hold and that retrying confirmation does not create another booking.

[16 PostgreSQL integration tests passed](https://github.com/bharathreddy55/SeatSync/actions/runs/52699161404/job/163094128367) across inventory (6), booking (3) and password reset (7). The public guest demo runs in the browser and simulates payment.

**Next measurement** · Compare overlapping requests with disjoint seat requests at equal concurrency in staging. Record p95 latency, conflict rate and partial holds. The integration results establish correctness for the tested cases only.

[Deployment notes](https://github.com/bharathreddy55/SeatSync#local-setup) · [Profile](../README.md)

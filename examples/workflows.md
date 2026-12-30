# Project workflows

[Back to the featured projects](../README.md#featured-projects)

## ResearchAgent

The API saves the request in PostgreSQL before dispatching work through RabbitMQ. A worker runs the seven stages below. A quotation can match a source even when the claim overstates what the source says.

```mermaid
flowchart TD
  A["Plan the search"] --> B["Find sources"]
  B --> C["Read and save excerpts"]
  C --> D["Check claims against excerpts"]
  D --> E["Draft the report"]
  E --> F["Review the draft"]
  F -->|Revise once| E
  F -->|Proceed| G["Validate citations"]
  G --> H["Export the report"]
```

[System architecture](https://github.com/bharathreddy55/Research-Agent#%EF%B8%8F-system-architecture) · [Sample evidence review](evidence-example.pdf) · [Synthetic cases](https://github.com/bharathreddy55/Research-Agent/blob/main/evaluation/v1/cases.json)

## SeatSync

The inventory service checks the entire group of seats in one transaction. A competing request cannot keep part of a failed reservation. The public guest demo runs in the browser and uses simulated checkout.

```mermaid
flowchart TD
  A["Request a group of seats"] --> B["Lock inventory rows in PostgreSQL"]
  B --> C{"All seats available?"}
  C -->|No| D["Return without a partial hold"]
  C -->|Yes| E["Hold the group until expiry"]
  E --> F{"Valid hold at confirmation?"}
  F -->|No| G["Reject confirmation"]
  F -->|Yes| H["Confirm the reservation"]
  H --> I["Publish the confirmation through Kafka"]
```

[Service architecture](https://github.com/bharathreddy55/SeatSync#%EF%B8%8F-system-architecture) · [PostgreSQL integration run](https://github.com/bharathreddy55/SeatSync/actions/runs/51037414150)

## GateLabs

Each exam has its own scoring rules. The guest workspace stores practice activity in the browser so a visitor can explore the review screen without an account.

```mermaid
flowchart TD
  A["Submit a practice paper"] --> B["Apply the exam marking rules"]
  B --> C["Save the attempt"]
  C --> D["Compare topic scores"]
  C --> E["Review wrong and skipped answers"]
  D --> F["Choose the next topic to practice"]
  E --> F
```

[Sample results screen](https://bharath-reddy-mu.vercel.app/Photos/gatelabs-results.png) · [Test instructions](https://github.com/bharathreddy55/Portfolio_Bharath#reproducing-the-project-results)

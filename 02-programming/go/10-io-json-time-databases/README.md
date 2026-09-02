# Stage 10 — I/O, JSON, Time, and Databases

## Goal

Treat external data, resources, time, and persistence as unreliable system boundaries.

## English explanation

Go's `io.Reader` and `io.Writer` make streaming composition possible without loading everything into memory. JSON decoding does not make data trustworthy. Time values must distinguish an instant from a human-local schedule. `database/sql` is a pool manager; a transaction is a bounded unit of consistency, not a repository decoration.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`io.Reader/Writer` អនុញ្ញាត stream data ដោយមិន load ទាំងអស់ក្នុង memory។ JSON decode បាន មិនមានន័យថា valid ទេ។ Time ត្រូវបំបែក instant ពី local schedule។ `sql.DB` ជា connection pool ហើយ transaction ត្រូវប្រើសម្រាប់ consistency boundary។

## Boundary pipeline

```mermaid
flowchart LR
    B["Bounded bytes"] --> D["Decode"]
    D --> V["Validate"]
    V --> M["Map to domain"]
    M --> TX["Transaction"]
    TX --> O["Encode safe output"]
```

```go
dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
dec.DisallowUnknownFields()
if err := dec.Decode(&input); err != nil {
	return clientError("invalid JSON")
}
```

For transactions:

```go
tx, err := db.BeginTx(ctx, nil)
if err != nil { return err }
defer tx.Rollback()

// all reads/writes participating in the invariant use tx

if err := tx.Commit(); err != nil { return err }
```

## Time model

- store real instants as UTC timestamps;
- store the IANA zone when the original/local meaning matters (`Asia/Phnom_Penh`);
- recurring 09:00 clinic hours are local civil time, not a permanent UTC offset;
- inject a clock when business rules depend on “now.”

## What developers often miss

1. Limit request/file size before decoding to prevent memory exhaustion.
2. Close HTTP response bodies and files; drain/reuse behavior may matter for clients.
3. JSON distinguishes missing, null, zero, and empty only if your DTO can model them.
4. Exported struct fields and tags define wire contracts; do not expose domain structs accidentally.
5. Set database pool limits and observe wait time; defaults are not capacity planning.
6. Always check `rows.Err()` after iteration and close rows.
7. A transaction must use `tx`, not accidentally call `db` mid-operation.
8. Retrying non-idempotent transactions can duplicate effects.
9. Time zone offsets change; IANA zone rules are not the same as `UTC+7`.

## Exercises

- [ ] Stream-copy a file while hashing it with `io.MultiWriter`.
- [ ] Decode strict JSON and distinguish omitted from explicit zero.
- [ ] Implement a transaction that prevents double booking with a database constraint.

## Interview checks

- Why is `sql.DB` safe and intended to be long-lived?
- How do you model PATCH fields?
- Instant, offset, and time zone: what differs?


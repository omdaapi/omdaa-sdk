# Go module versioning

The Go client lives at:

```text
github.com/omdaapi/omdaa-sdk/packages/omdaa-go
```

## Current published tag

The latest **Go-specific** git tag is:

```text
packages/omdaa-go/v1.1.1
```

Install:

```bash
go get github.com/omdaapi/omdaa-sdk/packages/omdaa-go@v1.1.1
```

## Relation to SDK 1.2.0 (Node / PHP / Python)

Other language packages in this monorepo are at **1.2.0**, but **no `v1.2.0` Go module tag has been published yet**. Documentation intentionally references **`v1.1.1`** until maintainers cut a new tag (out of scope for docs-only PRs).

## Mail on Go

Go does not expose the full `mail` / `mailboxes` resource surface. Use:

- REST (`examples/mail/send-text.go`), or
- MCP mail tools ([`docs/mail/`](../mail/))

**Arabic:** same policy — see [README](../../packages/omdaa-go/README.md).
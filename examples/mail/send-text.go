// REST example: POST /mail/send (no Go mail helper required).
// go run examples/mail/send-text.go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	key := os.Getenv("OMDAA_API_KEY")
	mailbox := os.Getenv("OMDAA_MAILBOX_ID")
	if key == "" || mailbox == "" {
		fmt.Fprintln(os.Stderr, "Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.")
		os.Exit(1)
	}
	to := os.Getenv("OMDAA_MAIL_TO")
	if to == "" {
		to = "recipient@example.com"
	}
	body, _ := json.Marshal(map[string]interface{}{
		"mailboxId": mailbox,
		"to":        []string{to},
		"subject":   "Omdaa Mail test",
		"text":      "Hello from examples/mail/send-text.go",
	})
	req, _ := http.NewRequest(http.MethodPost, "https://omdaa.com/api/v1/mail/send", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+key)
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()
	b, _ := io.ReadAll(res.Body)
	fmt.Println(res.StatusCode, string(b))
	if res.StatusCode >= 400 {
		os.Exit(1)
	}
}
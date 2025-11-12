package main

type Task struct {
    ID          string `json:"id"`
    Title       string `json:"title"`
    Description string `json:"description"`
    Status      string `json:"status"` // "todo", "in-progress", "done"
}

var tasks = make(map[string]Task)

var validStatuses = map[string]bool{
    "todo":       true,
    "in-progress": true,
    "done":       true,
}
package main

import (
    "encoding/json"
    "net/http"
    "github.com/gorilla/mux"
    "github.com/google/uuid"
)

func enableCORS(w *http.ResponseWriter) {
    (*w).Header().Set("Access-Control-Allow-Origin", "*")
    (*w).Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    (*w).Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func GetTasks(w http.ResponseWriter, r *http.Request) {
    enableCORS(&w)
    
    // Converter map para slice
    tasksSlice := make([]Task, 0, len(tasks))
    for _, task := range tasks {
        tasksSlice = append(tasksSlice, task)
    }
    
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(tasksSlice)
}

func CreateTask(w http.ResponseWriter, r *http.Request) {
    enableCORS(&w)
    
    var task Task
    if err := json.NewDecoder(r.Body).Decode(&task); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    
    // Validações
    if task.Title == "" {
        http.Error(w, "Title is required", http.StatusBadRequest)
        return
    }
    
    // Gerar ID único
    task.ID = uuid.New().String()
    
    // Status padrão
    if task.Status == "" {
        task.Status = "todo"
    }
    
    // Validar status
    if !validStatuses[task.Status] {
        http.Error(w, "Invalid status", http.StatusBadRequest)
        return
    }
    
    // Salvar tarefa
    tasks[task.ID] = task
    
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    json.NewEncoder(w).Encode(task)
}

func UpdateTask(w http.ResponseWriter, r *http.Request) {
    enableCORS(&w)
    
    vars := mux.Vars(r)
    id := vars["id"]
    
    var updatedTask Task
    if err := json.NewDecoder(r.Body).Decode(&updatedTask); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    
    // Validações
    if updatedTask.Title == "" {
        http.Error(w, "Title is required", http.StatusBadRequest)
        return
    }
    
    if !validStatuses[updatedTask.Status] {
        http.Error(w, "Invalid status", http.StatusBadRequest)
        return
    }
    
    // Verificar se tarefa existe
    if _, exists := tasks[id]; !exists {
        http.Error(w, "Task not found", http.StatusNotFound)
        return
    }
    
    // Atualizar tarefa
    updatedTask.ID = id
    tasks[id] = updatedTask
    
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(updatedTask)
}

func DeleteTask(w http.ResponseWriter, r *http.Request) {
    enableCORS(&w)
    
    vars := mux.Vars(r)
    id := vars["id"]
    
    // Verificar se tarefa existe
    if _, exists := tasks[id]; !exists {
        http.Error(w, "Task not found", http.StatusNotFound)
        return
    }
    
    // Excluir tarefa
    delete(tasks, id)
    w.WriteHeader(http.StatusNoContent)
}

func OptionsHandler(w http.ResponseWriter, r *http.Request) {
    enableCORS(&w)
    w.WriteHeader(http.StatusOK)
}
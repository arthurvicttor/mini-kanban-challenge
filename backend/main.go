package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

func main() {
    router := mux.NewRouter()
    
    // Configurar rotas
    router.HandleFunc("/tasks", GetTasks).Methods("GET")
    router.HandleFunc("/tasks", CreateTask).Methods("POST")
    router.HandleFunc("/tasks/{id}", UpdateTask).Methods("PUT")
    router.HandleFunc("/tasks/{id}", DeleteTask).Methods("DELETE")
    
    // Handlers para CORS preflight
    router.HandleFunc("/tasks", OptionsHandler).Methods("OPTIONS")
    router.HandleFunc("/tasks/{id}", OptionsHandler).Methods("OPTIONS")
    
    // Inicializar com algumas tarefas de exemplo
    initializeSampleTasks()
    
    log.Println("🚀 Server running on port 8080")
    log.Fatal(http.ListenAndServe(":8080", router))
}

func initializeSampleTasks() {
    tasks["1"] = Task{
        ID:          "1",
        Title:       "Tarefa de Exemplo",
        Description: "Esta é uma tarefa de exemplo",
        Status:      "todo",
    }
    
    tasks["2"] = Task{
        ID:          "2",
        Title:       "Tarefa em Progresso",
        Description: "Esta tarefa está em andamento",
        Status:      "in-progress",
    }
    
    tasks["3"] = Task{
        ID:          "3",
        Title:       "Tarefa Concluída",
        Description: "Esta tarefa foi finalizada",
        Status:      "done",
    }
    
    log.Println("📝 Tarefas de exemplo inicializadas")
}
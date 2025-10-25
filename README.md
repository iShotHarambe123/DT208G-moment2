# 📝 Todo App - Att Göra Lista

En enkel todo-applikation byggd med TypeScript som hjälper dig hålla koll på dina uppgifter.

## 🎯 Vad gör den?

- ➕ Lägga till uppgifter med prioriteter
- ✅ Markera som klara
- ✏️ Redigera befintliga uppgifter
- 🗑️ Ta bort uppgifter
- 📊 Visa statistik
- 🔄 Sortera efter datum eller prioritet

## 🏗️ Projektstruktur

```
Uppgift 2/
├── index.html              # Huvudsidan
├── styles.css              # Styling
├── package.json            # Projektinställningar
└── src/
    ├── main.ts             # Huvudfilen som startar appen
    ├── interfaces/Todo.ts  # Definierar hur en todo ser ut
    └── classes/TodoList.ts # Hanterar alla todos
```

## 🧠 Hur koden fungerar

### 📋 Todo Interface

Definierar strukturen för varje uppgift:

```typescript
export interface Todo {
  task: string; // Uppgiftstexten
  completed: boolean; // Klar eller inte
  priority: number; // 1-3 (1 = viktigast)
  createdAt: Date; // När den skapades
  completedAt?: Date; // När den blev klar
}
```

### 🎛️ TodoList Klass

"Hjärnan" som hanterar alla uppgifter:

- Sparar todos i en array
- Validerar ny input
- Sparar till localStorage
- Ger statistik

### 🖥️ TodoApp Klass

"Ansiktet" som hanterar användargränssnittet:

- Skapar HTML för varje todo
- Lyssnar på knapptryck
- Uppdaterar sidan
- Hanterar redigering

## 💡 Varför den här strukturen?

**Separation of Concerns:**

- `Todo.ts` → Datastruktur
- `TodoList.ts` → Logik
- `TodoApp.ts` → Användargränssnitt

**Fördelar:**

- 🔍 Lätt att hitta och ändra kod
- 🔄 Återanvändbar kod
- 🛡️ TypeScript hjälper undvika fel
- 🧪 Enkelt att testa

## ✨ Funktioner

✅ Lägg till uppgifter med prioritet  
✅ Markera som klara  
✅ Redigera uppgifter  
✅ Ta bort uppgifter  
✅ Sortera och filtrera  
✅ Statistik  
✅ Lokal lagring  
✅ Responsiv design

## 🎓 Vad jag lärde mig

- TypeScript klasser och interfaces
- LocalStorage för datalagring
- Separation av logik och presentation
- Validering av användarinput
- Moduler (import/export)

---

// Interface som beskriver hur en todo ska se ut
export interface Todo {
  task: string;        // Texten för uppgiften
  completed: boolean;  // Om uppgiften är klar eller inte
  priority: number;    // Prioritet 1-3 (1 = viktigast, 3 = minst viktigt)
  createdAt: Date;     // När uppgiften skapades
  completedAt?: Date;  // När uppgiften blev klar
}
#include <stdio.h> 
#define MAX 5 
int queue[MAX]; 
int front = -1, rear = -1; 
void addJob() { 
 int job; 
 if ((rear + 1) % MAX == front) { 
 printf("Queue Overflow!\n"); 
 return; 
 } 
 printf("Enter Print Job ID: "); 
 scanf("%d", &job); 
 if (front == -1) 
 front = 0; 
 rear = (rear + 1) % MAX; 
 queue[rear] = job; 
 printf("Print job added.\n"); 
} 
void processJob() { 
 if (front == -1) { 
 printf("Queue Underflow!\n"); 
 return; 
 } 
 printf("Processed Print Job: %d\n", queue[front]); 
 if (front == rear) 
 front = rear = -1; 
 else 
 front = (front + 1) % MAX;
void display() { 
 int i; 
 if (front == -1) { 
 printf("Queue is empty.\n"); 
 return; 
 } 
 printf("Pending Print Jobs: "); 
 i = front; 
 while (1) { 
 printf("%d ", queue[i]); 
 if (i == rear) 
 break; 
 i = (i + 1) % MAX; 
 } 
 printf("\n"); 
} 
void countJobs() { 
 int count; 
 if (front == -1) 
 count = 0; 
 else 
 count = (rear - front + MAX) % MAX + 1; 
 printf("Number of waiting jobs: %d\n", count); 
} 
int main() { 
 int choice; 
 do { 
 printf("\n--- PRINTER QUEUE ---\n"); 
 printf("1. Add Print Job\n"); 
 printf("2. Process Print Job\n"); 
 printf("3. Display Pending Jobs\n"); 
printf("4. Number of Waiting Jobs\n"); 
 printf("5. Exit\n"); 
 printf("Enter choice: "); 
 scanf("%d", &choice); 
 switch (choice) { 
 case 1: 
 addJob(); 
 break; 
 case 2: 
 processJob(); 
 break; 
 case 3: 
 display(); 
 break; 
 case 4: 
 countJobs(); 
 break; 
 case 5: 
 printf("Exiting...\n"); 
 break; 
 default: 
 printf("Invalid choice!\n"); 
 } 
 } while (choice != 5); 
 return 0; 
}


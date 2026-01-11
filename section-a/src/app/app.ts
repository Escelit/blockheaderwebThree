import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type TransactionType = 'Credit' | 'Debit';

interface Transaction {
  id: number;
  amount: number;
  type: TransactionType;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'section-a';

  amount: number | null = null;
  type: TransactionType = 'Credit';

  transactions: Transaction[] = [];
  filter: 'All' | TransactionType = 'All';

  private nextId = 1;

  addTransaction() {
    if (this.amount === null || this.amount <= 0) return;

    this.transactions.push({
      id: this.nextId++,
      amount: this.amount,
      type: this.type,
    });

    this.amount = null;
    this.sortTransactions();
  }

  setFilter(filter: 'All' | TransactionType) {
    this.filter = filter;
  }

  get filteredTransactions(): Transaction[] {
    if (this.filter === 'All') return this.transactions;
    return this.transactions.filter((t) => t.type === this.filter);
  }

  get netBalance(): number {
    return this.filteredTransactions.reduce((total, t) => {
      return t.type === 'Credit' ? total + t.amount : total - t.amount;
    }, 0);
  }

  private sortTransactions() {
    this.transactions.sort((a, b) => b.amount - a.amount);
  }
}

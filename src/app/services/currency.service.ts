import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private currencies = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'INR', name: 'Indian Rupee' }
  ];

  private rates: { [key: string]: number } = {
    USD: 1.00,
    EUR: 0.85,
    GBP: 0.73,
    JPY: 110.0,
    INR: 74.5
  };

  getCurrencies() {
    return this.currencies;
  }

  convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
    if (!amount) return 0;

    const usdAmount = fromCurrency === 'USD' 
      ? amount 
      : amount / this.rates[fromCurrency];

    const result = usdAmount * this.rates[toCurrency];
    return Math.round(result * 100) / 100;
  }

  getExchangeRate(fromCurrency: string, toCurrency: string): number {
    const rate = this.rates[toCurrency] / this.rates[fromCurrency];
    return Math.round(rate * 10000) / 10000;
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CurrencyService } from '../../services/currency.service';

@Component({
  selector: 'app-currency-converter',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './currency-converter.component.html',
  styleUrls: ['./currency-converter.component.css']
})
export class CurrencyConverterComponent {
  amount = 1;
  fromCurrency = 'USD';
  toCurrency = 'EUR';
  result = 0;
  currencies = this.currencyService.getCurrencies();

  constructor(private currencyService: CurrencyService) {
    this.convert();
  }

  convert() {
    this.result = this.currencyService.convertCurrency(
      this.amount,
      this.fromCurrency,
      this.toCurrency
    );
  }

  swapCurrencies() {
    [this.fromCurrency, this.toCurrency] = [this.toCurrency, this.fromCurrency];
    this.convert();
  }

  getExchangeRate(): number {
    return this.currencyService.getExchangeRate(this.fromCurrency, this.toCurrency);
  }
}
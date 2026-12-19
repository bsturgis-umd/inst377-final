# StockPlanner

Bryan Sturgis
INST377 Final Project

## Project Description

StockPlanner is a website that helps users estimate how much
money they would make or lose when selling stocks.

Users can look up stock prices, enter their purchase information,
calculate profits or losses, estimate taxes, and save their sales.

The website uses Alpha Vantage to get stock prices and Supabase
to store saved sales.

## Target Browsers

- Google Chrome
- Microsoft Edge
- Firefox
- Safari
- Chrome on Android
- Safari on iOS

## Technologies Used

- HTML
- CSS
- JavaScript
- Chart.js
- SweetAlert2
- Supabase
- Alpha Vantage
- Vercel

## Developer Manual

[View Developer Manual](docs/developer-manual.md)

### Installation

1. Install Node.js and Git.
2. Clone the GitHub repository.
3. Open the project in VS Code.
4. Set up Supabase and Alpha Vantage.
5. Connect the project to Vercel.

### Running the Website

Run the following commands in the terminal.

    npx vercel link
    npx vercel dev

Open the localhost link provided in the terminal.

### API Endpoints

- GET /api/stock gets stock prices from Alpha Vantage.
- GET /api/sales retrieves saved sales from Supabase.
- POST /api/save saves sales to Supabase.

### Testing

Enter stock information and click Calculate.
Check that the calculations and chart are correct.
Save a sale and refresh the page to make sure it was saved.

### Known Limitations

- Stock prices may be delayed.
- Tax calculations are estimates.
- Users cannot edit or delete saved sales.

### Future Improvements

- Add user accounts.
- Allow users to edit and delete sales.
- Add historical stock price charts.
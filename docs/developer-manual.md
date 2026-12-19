# Developer Manual

## Installation

Install Node.js, Git, and Visual Studio Code.

Clone the repository using the following commands.

    git clone https://github.com/bsturgis-umd/inst377-final.git
    cd inst377-final

Chart.js and SweetAlert2 are included in dashboard.html
and do not need to be installed separately.

## Database Setup

Create a Supabase project and use the Table Editor to
create a table named sales.

Add the following columns.

| Column | Type |
| --- | --- |
| id | int8 |
| created_at | timestamptz |
| planner | uuid |
| ticker | text |
| shares | int4 |
| buy | numeric |
| sell | numeric |
| rate | numeric |
| kind | text |
| day | date |

Set id as the auto-generated primary key.

## Environment Variables

Add the following environment variables to Vercel.

- SUPABASE_URL
- SUPABASE_SECRET_KEY
- ALPHA_KEY

These connect the website to Supabase and Alpha Vantage.

## Running the Website

Open the VS Code terminal and run these commands.

    npx vercel link
    npx vercel dev

Open the localhost link provided.

## Deployment

1. Upload the project to GitHub.
2. Import the repository into Vercel.
3. Select Other as the framework.
4. Add the environment variables.
5. Click Deploy.

## API Endpoints

### GET /api/stock

Gets the latest available stock price and trading date.

Example: /api/stock?symbol=AMZN

### GET /api/sales

Gets previously saved sales from Supabase for the
current browser.

### POST /api/save

Saves the stock ticker, shares, purchase price,
selling price, tax rate, sale type, and date.

Both database endpoints use the x-planner header
to identify the browser.

## Testing

Testing is done manually.

1. Open the dashboard.
2. Enter AMZN and click Use latest quote.
3. Enter 10 shares.
4. Enter a purchase price of $100.
5. Enter a selling price of $150.
6. Enter a tax rate of 20%.
7. Select a date and check Save this sale.
8. Click Calculate.

Expected results:

- Profit of $500
- Estimated tax of $100
- After-tax proceeds of $1,400

Check that the chart displays correctly.
Refresh the page to make sure the sale was saved.

## Known Limitations

- Alpha Vantage limits API requests.
- Stock prices may be delayed.
- Taxes are estimates.
- Clearing browser storage disconnects saved sales.
- The website does not have user accounts.

## Future Improvements

- Add user accounts.
- Edit and delete saved sales.
- Track multiple stocks.
- Add historical stock charts.
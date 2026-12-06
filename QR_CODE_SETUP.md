# QR Code Setup for Vendor-Specific Menu Access

## Overview
When customers scan a table QR code, they are directed to that specific vendor's menu page with the table number pre-selected for ordering.

## How It Works

### QR Code URL Structure
QR codes generate URLs in this format:
```
https://your-domain.com/{vendor-slug}?table=Table%20{number}
```

**Example:**
- Vendor slug: `demo-restaurant`
- Table number: `4`
- Generated URL: `https://digtal-menu-nine.vercel.app/demo-restaurant?table=Table%204`

### Current Live Deployment
- **Frontend URL:** https://digtal-menu-nine.vercel.app
- **Backend URL:** https://server-eight-gamma-85.vercel.app

### Configuration for Production

1. **Login as Vendor**
   - Go to: https://digtal-menu-nine.vercel.app/login
   - Use vendor credentials or register a new restaurant

2. **Navigate to Table QR Tab**
   - Go to Dashboard → Table QR tab

3. **Set Production Base URL**
   - In the "QR Code Base URL Configuration" section
   - Enter your production domain (e.g., `https://menu.yourrestaurant.com`)
   - Leave empty to use the current domain

4. **Generate and Test QR Codes**
   - Select a table from the list
   - Click "Test QR" to verify the URL works
   - Click "Download PNG" to save the QR code image
   - Click "Print Tent Card" to print the table tent

### Route Handling

The router (in `src/router.tsx`) handles vendor URLs:
```typescript
{
  path: '/:vendorSlug',
  element: <CustomerView />,
}
```

The `CustomerView` component:
1. Extracts `vendorSlug` from the URL
2. Finds the matching vendor from the loaded vendors
3. Sets it as the active vendor
4. Extracts `table` query parameter to pre-select the table

### Example URLs

| Vendor Slug | Table | Generated URL |
|-------------|-------|---------------|
| demo-restaurant | 1 | `https://domain.com/demo-restaurant?table=Table%201` |
| pizza-parlor | VIP-1 | `https://domain.com/pizza-parlor?table=Table%20VIP-1` |
| chinese-wok | 12 | `https://domain.com/chinese-wok?table=Table%2012` |

## Custom Domain Setup (Optional)

If you want to use a custom domain for your restaurant:

1. **Add Custom Domain in Vercel**
   - Go to Vercel project → Settings → Domains
   - Add your domain (e.g., `menu.yourrestaurant.com`)
   - Configure DNS records as instructed

2. **Update QR Code Base URL**
   - In the Table QR tab, enter your custom domain
   - Generate new QR codes with the updated URL

3. **SSL Certificate**
   - Vercel automatically provisions SSL for custom domains
   - No additional configuration needed

## Testing

To test if a QR code URL works:
1. Manually open the URL in a browser
2. Should load the vendor's menu page
3. Table number should be auto-selected in the table indicator
4. Customer can browse menu and place orders

## Current Status

✅ Vendor-specific routing is working
✅ QR codes generate correct URLs
✅ Table number is passed via query parameter
✅ Customer view loads correctly with vendor data
✅ Backend routing fixed for multi-segment paths
✅ Login authentication working
✅ Order status updates working

## Deployment Notes

- Local commits are ahead of origin/main
- Push to GitHub to update original `dw-digital-menu.vercel.app`
- New deployment `digtal-menu-nine.vercel.app` has all fixes applied

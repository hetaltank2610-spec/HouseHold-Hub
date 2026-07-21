# Service Management System - Complete Guide

## Overview
The system now supports full CRUD operations (Create, Read, Update, Delete) for services with automatic synchronization across all pages.

## Features Implemented

### 1. **Add Service**
- Category managers can add new services from their dashboard
- Fields: Name, Price, Description, Image URL (optional)
- Automatically syncs with category services array
- Appears immediately on Services page

### 2. **Edit Service**
- Update service name, price, description, or image
- Changes reflect across all pages instantly
- Category services array updates automatically

### 3. **Delete Service**
- Remove services from category dashboard
- Automatically removes from category services array
- Updates Services page in real-time

### 4. **Image Management**
- Custom image URLs can be added per service
- Falls back to default imageMap if no custom image
- Same images used across Home, Services, and Category pages

## How It Works

### Backend Synchronization
**File: `backend/routes/service.js`**

When a service is:
- **Created**: Adds service name to Category.services array
- **Updated**: Updates Category.services array if name changes
- **Deleted**: Removes service name from Category.services array

### Frontend Integration

**Services Page** (`frontend/src/app/pages/services/services.component.ts`)
- Loads services directly from database
- Displays custom images or defaults from imageMap
- Real-time updates when services change

**Category Dashboard** (`frontend/src/app/pages/category-dashboard/category-dashboard.component.ts`)
- Full CRUD interface for managers
- Image field in add/edit form
- Instant refresh after operations

## Usage Instructions

### For Category Managers

1. **Login** with manager credentials:
   - cleaning@gmail.com / password
   - repair@gmail.com / password
   - etc.

2. **Add Service**:
   - Click "Services" tab
   - Click "+ Add Service"
   - Fill in: Name, Price, Description
   - (Optional) Add custom image URL
   - Click "Save"

3. **Edit Service**:
   - Click "✏️ Edit" on any service card
   - Modify fields
   - Click "Save"

4. **Delete Service**:
   - Click "🗑️ Delete" on any service card
   - Confirm deletion

### Changes Sync To:
- ✅ Category Dashboard (immediate)
- ✅ Services Page (on reload/revisit)
- ✅ Home Page (uses same image system)
- ✅ Database (persistent)

## Database Schema

**Service Model** (`backend/models/Service.js`)
```javascript
{
  name: String,
  category: String,
  price: String,
  description: String,
  image: String,        // NEW: Custom image URL
  bookings: Number,
  createdAt: Date
}
```

## API Endpoints

- `GET /api/services?category=CategoryName` - Get services by category
- `POST /api/services` - Create new service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

## Image Priority

1. **Custom Image** (from database `service.image`)
2. **Default ImageMap** (hardcoded in component)
3. **Placeholder** (via.placeholder.com)

## Testing

1. Login as a category manager
2. Add a new service with custom image
3. Visit Services page - new service appears
4. Edit the service - changes reflect
5. Delete the service - removed from all pages

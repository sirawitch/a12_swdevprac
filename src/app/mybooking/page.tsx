import React from 'react';
import BookingList from '@/components/BookingList';
export default function MyBookingPage() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
        My Venue Bookings
      </h1>
      <BookingList />
    </main>
  );
}
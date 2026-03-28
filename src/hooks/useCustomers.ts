// Example hook for fetching data
'use client';

import { useState, useEffect } from 'react';
import { Customer, ApiResponse } from '@/types';
import { customerService } from '@/utils/services';

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const response: ApiResponse<Customer[]> = await customerService.getAll();
        if (response.data) {
          setCustomers(response.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return { customers, loading, error };
}

import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'

export function useVentas() {
  const list = (filters?: {
    fechaInicio?: string;
    fechaFin?: string;
    estado?: string;
    search?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (filters?.fechaInicio) queryParams.append('fechaInicio', filters.fechaInicio);
    if (filters?.fechaFin) queryParams.append('fechaFin', filters.fechaFin);
    if (filters?.estado) queryParams.append('estado', filters.estado);
    if (filters?.search) queryParams.append('search', filters.search);

    const queryString = queryParams.toString();
    const url = `/ventas${queryString ? `?${queryString}` : ''}`;

    return useQuery({ queryKey: ['ventas', filters], queryFn: async () => (await api.get(url)).data });
  }
  const get = (id: string) => useQuery({ queryKey: ['venta', id], queryFn: async () => (await api.get(`/ventas/${id}`)).data })
  return { list, get }
}


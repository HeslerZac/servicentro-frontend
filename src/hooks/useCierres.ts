import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'

export function useCierres(filters?: {
  fechaInicio?: string;
  fechaFin?: string;
  search?: string;
}) {
  const qc = useQueryClient()

  const queryParams = new URLSearchParams();
  if (filters?.fechaInicio) queryParams.append('fechaInicio', filters.fechaInicio);
  if (filters?.fechaFin) queryParams.append('fechaFin', filters.fechaFin);
  if (filters?.search) queryParams.append('search', filters.search);

  const queryString = queryParams.toString();
  const url = `/cierres${queryString ? `?${queryString}` : ''}`;

  const list = useQuery({
    queryKey: ['cierres', filters],
    queryFn: async () => (await api.get(url)).data
  })
  const generar = useMutation({ mutationFn: async (dto: any) => (await api.post('/cierres', dto)).data, onSuccess: () => qc.invalidateQueries({ queryKey: ['cierres'] }) })
  return { list, generar }
}


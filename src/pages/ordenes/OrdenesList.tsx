import { useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useOrdenes, type FiltrosOrden } from '../../hooks/useOrdenes'
import { EstadoPill } from '../../components/ui/EstadoPill'
import { useAuth } from '../../auth/AuthContext'
import { useToast } from '../../components/ui/Toast'
import { DataTable } from '../../components/ui/DataTable'
import type { ColumnDef } from '@tanstack/react-table'
import { Card, CardHeader } from '../../components/ui/Card'

const ESTADOS = ['TODAS', 'EN_CURSO', 'FINALIZADA', 'CANCELADA'] as const
type EstadoChip = typeof ESTADOS[number]

type Orden = {
  id: string
  numero: string
  cliente?: { nombre?: string }
  estado: 'EN_CURSO' | 'FINALIZADA' | 'CANCELADA' | string
  creadaEn: string
  total?: string
}

export function OrdenesList() {
  const [sp, setSp] = useSearchParams()
  const estadoChip: EstadoChip = (sp.get('estado') as EstadoChip) || 'EN_CURSO'
  const desde = sp.get('desde') || ''
  const hasta = sp.get('hasta') || ''
  const q = sp.get('q') || ''

  const filtros: FiltrosOrden = useMemo(
    () => ({
      estado: estadoChip === 'TODAS' ? undefined : (estadoChip as FiltrosOrden['estado']),
      desde: desde || undefined,
      hasta: hasta || undefined,
      q: q || undefined,
    }),
    [estadoChip, desde, hasta, q],
  )

  const ordenesHook = useOrdenes()
  const res = ordenesHook.list(filtros)
  const data = (res.data as Orden[]) || []
  const isFetching = res.isFetching
  const { finalizar, cancelar } = ordenesHook
  const { usuario } = useAuth()
  const toast = useToast()
  const nav = useNavigate()

  const setParam = (k: string, v?: string) => {
    const next = new URLSearchParams(sp)
    if (v && v.length) next.set(k, v)
    else next.delete(k)
    setSp(next, { replace: true })
  }

  const columns = useMemo<ColumnDef<Orden>[]>(
    () => [
      { accessorKey: 'numero', header: '# Orden' },
      { accessorFn: (row) => row.cliente?.nombre || '-', header: 'Cliente' },
      {
        accessorKey: 'estado',
        header: 'Estado',
        cell: ({ row }) => <EstadoPill estado={row.original.estado} />,
      },
      {
        accessorKey: 'creadaEn',
        header: 'Creada',
        cell: ({ row }) => new Date(row.original.creadaEn).toLocaleString(),
      },
      {
        accessorKey: 'total',
        header: 'Total',
        cell: ({ row }) => Number(row.original.total || 0).toFixed(2),
      },
      {
        id: 'acciones',
        header: 'Acciones',
        cell: ({ row }) => {
          const o = row.original
          const puede = usuario?.rol === 'ADMINISTRADOR' || usuario?.rol === 'SECRETARIA'
          return (
            <div className="flex items-center justify-end gap-2">
              <Link to={`/ordenes/${o.id}`} className="text-[#004c99] hover:underline">
                Ver
              </Link>
              {puede && o.estado === 'EN_CURSO' && (
                <>
                  <button
                    className="btn bg-[#013f7c] text-white"
                    disabled={isFetching}
                    onClick={async () => {
                      if (!confirm('¿Finalizar esta orden (sin cobrar)?')) return
                      try {
                        await finalizar.mutateAsync(o.id)
                        toast.success('Orden finalizada')
                      } catch (e: any) {
                        toast.error(e?.response?.data?.message || 'No se pudo finalizar')
                      }
                    }}
                    title="Finalizar"
                  >
                    Finalizar
                  </button>
                  <Link className="btn bg-[#ffd322] text-black" to={`/ordenes/${o.id}/cobro`}>
                    Cobrar
                  </Link>
                  <button
                    className="btn bg-[#FF0303] text-white"
                    disabled={isFetching}
                    onClick={async () => {
                      if (!confirm('¿Cancelar la orden?')) return
                      try {
                        await cancelar.mutateAsync({ id: o.id })
                        toast.success('Orden cancelada')
                      } catch (e: any) {
                        toast.error(e?.response?.data?.message || 'No se pudo cancelar')
                      }
                    }}
                    title="Cancelar"
                  >
                    Cancelar
                  </button>
                </>
              )}
            </div>
          )
        },
      },
    ],
    [isFetching, usuario, cancelar, finalizar, nav, toast],
  )

  return (
    <Card>
      <CardHeader title="Órdenes de Servicio" actions={<Link to="/ordenes/nueva" className="btn bg-[#ffd322] text-black">Nueva Orden</Link>} />
      <div className="flex flex-wrap items-end gap-3 mb-4">
        <div className="flex gap-2">
          {ESTADOS.map((e) => {
            const active = estadoChip === e
            return (
              <button
                key={e}
                onClick={() => setParam('estado', e)}
                className={`px-3 py-1 rounded-full text-sm border ${active ? 'bg-[#013f7c] text-white' : 'bg-white text-[#5B6672] border-[#D9D9D9]'}`}
              >
                {e.replace('_', ' ')}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#5B6672]">Desde</label>
          <input type="date" value={desde} onChange={(e) => setParam('desde', e.target.value)} className="border rounded px-2 py-1 text-sm bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" />
          <label className="text-sm text-[#5B6672]">Hasta</label>
          <input type="date" value={hasta} onChange={(e) => setParam('hasta', e.target.value)} className="border rounded px-2 py-1 text-sm bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" />
        </div>
      </div>
            <DataTable columns={columns} data={data} />
          </Card>
        )
      }
      



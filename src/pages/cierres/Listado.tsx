import { useCierres } from '../../hooks/useCierres'
import { Card, CardHeader } from '../../components/ui/Card'
import { Table, THead, Th, TBody, Tr, Td } from '../../components/ui/Table'
import { useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce'

export default function CierresListado() {
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  const { list } = useCierres({
    fechaInicio,
    fechaFin,
    search: debouncedSearchTerm,
  })
  const items = list.data || []
  return (
    <Card>
      <CardHeader title={`Cierres (${items.length})`} />
      <div className="p-4 flex gap-4">
        <input
          type="date"
          className="input"
          placeholder="Fecha Inicio"
          value={fechaInicio}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFechaInicio(e.target.value)}
        />
        <input
          type="date"
          className="input"
          placeholder="Fecha Fin"
          value={fechaFin}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFechaFin(e.target.value)}
        />
        <input
          type="text"
          className="input"
          placeholder="Buscar por periodo"
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
        />
      </div>
      <Table>
        <THead>
          <Th>Período</Th>
          <Th>Fecha Inicio</Th>
          <Th>Fecha Fin</Th>
          <Th className="text-right">Total Costo</Th>
          <Th className="text-right">Total Venta</Th>
          <Th className="text-right">Total Ganancia</Th>
        </THead>
        <TBody>
          {items.map((c: any) => (
            <Tr key={c.id}>
              <Td>{c.periodo}</Td>
              <Td>{new Date(c.fechaInicio).toLocaleDateString()}</Td>
              <Td>{new Date(c.fechaFin).toLocaleDateString()}</Td>
              <Td className="text-right">Q {Number(c.totalCosto || 0).toFixed(2)}</Td>
              <Td className="text-right">Q {Number(c.totalVenta || 0).toFixed(2)}</Td>
              <Td className="text-right">Q {Number(c.totalGanancia || 0).toFixed(2)}</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </Card>
  )
}


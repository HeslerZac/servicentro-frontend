import { Card, CardHeader } from '../../components/ui/Card'
import { useCaja } from '../../hooks/useCaja'
import { useState } from 'react'
import { useToast } from '../../components/ui/Toast'

export default function CajaEstado() {
  const { getSesionActual, getResumen, abrir, cerrar } = useCaja()
  const { data: sesion, refetch, isLoading } = getSesionActual()
  const resumenQuery = getResumen()
  const [saldoInicial, setSaldoInicial] = useState('0.00')
  const [saldoReal, setSaldoReal] = useState('0.00')
  const [observaciones, setObservaciones] = useState('')
  const toast = useToast()

  if (isLoading) return <div>Cargando...</div>

  return (
    <div className="max-w-xl">
      <Card>
        <CardHeader title="Caja" />
        <div className="p-4 space-y-4 text-sm">
          <div>
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${sesion ? 'bg-green-100 text-[#009912]' : 'bg-gray-100 text-[#5B6672]'}`}>
              Estado: {sesion ? 'ABIERTA' : 'CERRADA'}
            </span>
          </div>
          {!sesion ? (
            <div className="space-y-2">
              <div>
                <label className="label text-[#5B6672]">Saldo inicial (efectivo)</label>
                <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" type="number" step="0.01" value={saldoInicial} onChange={(e)=>setSaldoInicial(e.target.value)} />
              </div>
              <button className="btn bg-[#ffd322] text-black" onClick={async()=>{
                try { await abrir.mutateAsync({ saldoInicialEfectivo: (Number(saldoInicial||0)).toFixed(2) }); toast.success('Caja abierta'); refetch() }
                catch(e:any){ toast.error(e?.response?.data?.message || 'No se pudo abrir caja') }
              }}>Abrir caja</button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[#838EAD]">Apertura</div>
                  <div>{new Date(sesion.fechaApertura).toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-[#838EAD]">Saldo inicial</div>
                  <div>Q {Number(sesion.saldoInicialEfectivo||0).toFixed(2)}</div>
                </div>
              </div>
              {resumenQuery.data && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="card bg-white"><div className="text-[#838EAD]">Efectivo</div><div className="text-lg font-semibold text-[#5B6672]">Q {Number(resumenQuery.data.sesion.totalEfectivo||0).toFixed(2)}</div></div>
                  <div className="card bg-white"><div className="text-[#838EAD]">Tarjeta</div><div className="text-lg font-semibold text-[#5B6672]">Q {Number(resumenQuery.data.sesion.totalTarjeta||0).toFixed(2)}</div></div>
                  <div className="card bg-white"><div className="text-[#838EAD]">Transfer</div><div className="text-lg font-semibold text-[#5B6672]">Q {Number(resumenQuery.data.sesion.totalTransfer||0).toFixed(2)}</div></div>
                  <div className="card bg-white"><div className="text-[#838EAD]">Ventas</div><div className="text-lg font-semibold text-[#5B6672]">{resumenQuery.data.ventasCount} (Q {Number(resumenQuery.data.ventasTotal||0).toFixed(2)})</div></div>
                </div>
              )}
              <div>
                <label className="label text-[#5B6672]">Saldo real contado (efectivo)</label>
                <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" type="number" step="0.01" value={saldoReal} onChange={(e)=>setSaldoReal(e.target.value)} />
              </div>
              <div>
                <label className="label text-[#5B6672]">Observaciones</label>
                <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" value={observaciones} onChange={(e)=>setObservaciones(e.target.value)} />
              </div>
              <button className="btn bg-[#013f7c] text-white" onClick={async()=>{
                try { await cerrar.mutateAsync({ saldoRealEfectivo: (Number(saldoReal||0)).toFixed(2), observaciones: observaciones || undefined }); toast.success('Caja cerrada'); refetch() }
                catch(e:any){ toast.error(e?.response?.data?.message || 'No se pudo cerrar caja') }
              }}>Cerrar caja</button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

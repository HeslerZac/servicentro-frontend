import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCierres } from '../../hooks/useCierres'
import { Card, CardHeader } from '../../components/ui/Card'
import { useToast } from '../../components/ui/Toast'

enum PeriodoCierre {
  DIARIO = 'DIARIO',
  SEMANAL = 'SEMANAL',
  MENSUAL = 'MENSUAL',
}

const schema = z.object({
  periodo: z.nativeEnum(PeriodoCierre),
  fechaInicio: z.string().min(1),
  fechaFin: z.string().min(1),
  observaciones: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export default function GenerarCierre() {
  const { generar } = useCierres()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const toast = useToast()
  const onSubmit = async (data: FormData) => {
    try {
      await generar.mutateAsync(data)
      toast.success('Cierre generado')
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Error generando cierre')
    }
  }
  return (
    <div className="max-w-xl">
      <Card>
        <CardHeader title="Generar Cierre" />
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="label text-[#5B6672]">Período</label>
              <select
                className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]"
                {...register('periodo')}
              >
                <option value={PeriodoCierre.DIARIO}>Diario</option>
                <option value={PeriodoCierre.SEMANAL}>Semanal</option>
                <option value={PeriodoCierre.MENSUAL}>Mensual</option>
              </select>
              {errors.periodo && (
                <div className="text-sm text-[#FF0303]">
                  {errors.periodo.message}
                </div>
              )}
            </div>
            <div>
              <label className="label text-[#5B6672]">Fecha Inicio</label>
              <input
                className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]"
                type="date"
                {...register('fechaInicio')}
              />
              {errors.fechaInicio && (
                <div className="text-sm text-[#FF0303]">
                  {errors.fechaInicio.message}
                </div>
              )}
            </div>
            <div>
              <label className="label text-[#5B6672]">Fecha Fin</label>
              <input
                className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]"
                type="date"
                {...register('fechaFin')}
              />
              {errors.fechaFin && (
                <div className="text-sm text-[#FF0303]">
                  {errors.fechaFin.message}
                </div>
              )}
            </div>
            <div>
              <label className="label text-[#5B6672]">Observaciones</label>
              <textarea
                className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]"
                {...register('observaciones')}
              />
              {errors.observaciones && (
                <div className="text-sm text-[#FF0303]">
                  {errors.observaciones.message}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn bg-[#ffd322] text-black" disabled={isSubmitting}>
              Generar
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}


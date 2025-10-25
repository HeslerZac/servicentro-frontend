import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Modal, ModalHeader } from './Modal'
import { useVehiculos } from '../../hooks/useVehiculos'
import { useToast } from './Toast'

const schema = z.object({
  clienteId: z.string().min(1, 'Cliente es requerido'),
  placa: z.string().min(3, 'Placa inválida'),
  marca: z.string().min(1, 'Marca es requerida'),
  linea: z.string().default(''),
  modelo: z.string().optional().default(''),
  color: z.string().optional().default(''),
})

type FormData = z.infer<typeof schema>

export function QuickCreateVehiculoModal({ open, onClose, clienteId, onCreated }: { open: boolean; onClose: () => void; clienteId: string; onCreated: (vehiculo: any) => void }) {
  const { create } = useVehiculos()
  const toast = useToast()
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { clienteId } })

  const onSubmit = async (data: FormData) => {
    try {
      const nuevo = await create.mutateAsync({
        clienteId: data.clienteId,
        placa: data.placa,
        marca: data.marca,
        linea: data.linea,
        modelo: data.modelo,
        color: data.color,
      })
      toast.success('Vehículo creado')
      reset({ clienteId })
      onCreated(nuevo)
      onClose()
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Error creando vehículo')
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <ModalHeader title="Crear vehículo" onClose={onClose} />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="label text-[#5B6672]">Cliente</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" value={clienteId} readOnly {...register('clienteId')} />
          {errors.clienteId && <p className="text-sm text-[#FF0303]">{errors.clienteId.message}</p>}
        </div>
        <div>
          <label className="label text-[#5B6672]">Placa</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('placa')} />
          {errors.placa && <p className="text-sm text-[#FF0303]">{errors.placa.message}</p>}
        </div>
        <div>
          <label className="label text-[#5B6672]">Marca</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('marca')} />
          {errors.marca && <p className="text-sm text-[#FF0303]">{errors.marca.message}</p>}
        </div>
        <div>
          <label className="label text-[#5B6672]">Línea/Modelo</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('linea')} />
        </div>
        <div>
          <label className="label text-[#5B6672]">Modelo</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('modelo')} />
        </div>
        <div>
          <label className="label text-[#5B6672]">Color</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('color')} />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn bg-[#013f7c] text-white" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn bg-[#ffd322] text-black" disabled={isSubmitting}>Crear</button>
        </div>
      </form>
    </Modal>
  )
}

